import {memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import * as d3 from 'd3';
import {Pause, Play, RotateCcw, ZoomIn, ZoomOut} from 'lucide-react';
import {
  COSMIC_NODES,
  EARTH_ORBIT_RADIUS,
  NIBIRU_ORBIT_PARAMS,
  RADIATION_BELT_RADIUS,
  type CosmicNode,
} from '../data/orbitNodes';

function getNibiruPosition(thetaRad: number): {
  x: number;
  y: number;
  solarDistanceAU: number;
  inEclipseZone: boolean;
} {
  const {cx, cy, rx, ry, rotationDeg} = NIBIRU_ORBIT_PARAMS;
  const rot = (rotationDeg * Math.PI) / 180;
  const lx = cx + rx * Math.cos(thetaRad);
  const ly = cy + ry * Math.sin(thetaRad);

  const cosR = Math.cos(rot);
  const sinR = Math.sin(rot);
  const x = lx * cosR - ly * sinR;
  const y = lx * sinR + ly * cosR;

  const pixelDist = Math.hypot(x, y);
  const solarDistanceAU = Number(((pixelDist / EARTH_ORBIT_RADIUS) * 1.0).toFixed(2));
  const inEclipseZone = pixelDist <= RADIATION_BELT_RADIUS + 8;

  return {x, y, solarDistanceAU, inEclipseZone};
}

export const OrbitMapPanel = memo(function OrbitMapPanel() {
  const [selectedId, setSelectedId] = useState<string>('nibiru');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [phaseDeg, setPhaseDeg] = useState<number>(38);

  const svgRef = useRef<SVGSVGElement>(null);
  const zoomLayerRef = useRef<SVGGElement>(null);
  const nibiruGroupRef = useRef<SVGGElement>(null);
  const nibiruLinkRef = useRef<SVGPathElement>(null);
  const phaseReadoutRef = useRef<HTMLSpanElement>(null);
  const distReadoutRef = useRef<HTMLSpanElement>(null);
  const zoneReadoutRef = useRef<HTMLSpanElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<
    SVGSVGElement,
    unknown
  > | null>(null);

  const thetaRef = useRef<number>((38 * Math.PI) / 180);
  const isPlayingRef = useRef<boolean>(isPlaying);
  isPlayingRef.current = isPlaying;

  const selectedNode = useMemo<CosmicNode>(
    () => COSMIC_NODES.find((n) => n.id === selectedId) ?? COSMIC_NODES[1],
    [selectedId],
  );

  // Precompute D3 orbital paths once
  const {nibiruOrbitPath, earthOrbitPath, observerLinks, gridRings} =
    useMemo(() => {
      const lineGen = d3
        .line<[number, number]>()
        .x((d) => d[0])
        .y((d) => d[1])
        .curve(d3.curveLinearClosed);

      const nibiruPoints: Array<[number, number]> = d3
        .range(0, 144)
        .map((i) => {
          const t = (i / 144) * Math.PI * 2;
          const pos = getNibiruPosition(t);
          return [pos.x, pos.y];
        });

      const earthPoints: Array<[number, number]> = d3.range(0, 96).map((i) => {
        const t = (i / 96) * Math.PI * 2;
        return [
          EARTH_ORBIT_RADIUS * Math.cos(t),
          EARTH_ORBIT_RADIUS * Math.sin(t),
        ];
      });

      const nodeMap = new Map(COSMIC_NODES.map((n) => [n.id, n]));
      const links = COSMIC_NODES.filter(
        (n) => n.linkTo && n.linkTo !== 'nibiru',
      ).map((source) => {
        const target = nodeMap.get(source.linkTo!)!;
        const midX = (source.x + target.x) / 2;
        const midY = (source.y + target.y) / 2 - 22;
        const pathGen = d3.path();
        pathGen.moveTo(source.x, source.y);
        pathGen.quadraticCurveTo(midX, midY, target.x, target.y);
        return {
          id: `${source.id}-${target.id}`,
          sourceId: source.id,
          color: source.color,
          d: pathGen.toString(),
        };
      });

      const rings = [
        {r: 74, label: '1.0 SA'},
        {r: 155, label: '2.1 SA'},
        {r: 235, label: '3.2 SA'},
        {r: 315, label: '4.3 SA'},
      ];

      return {
        nibiruOrbitPath: lineGen(nibiruPoints) ?? '',
        earthOrbitPath: lineGen(earthPoints) ?? '',
        observerLinks: links,
        gridRings: rings,
      };
    }, []);

  const syncNibiruVisuals = useCallback((thetaRad: number) => {
    const pos = getNibiruPosition(thetaRad);

    if (nibiruGroupRef.current) {
      nibiruGroupRef.current.setAttribute(
        'transform',
        `translate(${pos.x.toFixed(2)}, ${pos.y.toFixed(2)})`,
      );
    }

    if (nibiruLinkRef.current) {
      const colony = COSMIC_NODES.find((n) => n.id === 'anunnaki-colony');
      if (colony) {
        const p = d3.path();
        p.moveTo(colony.x, colony.y);
        p.quadraticCurveTo(
          (colony.x + pos.x) / 2,
          (colony.y + pos.y) / 2 + 26,
          pos.x,
          pos.y,
        );
        nibiruLinkRef.current.setAttribute('d', p.toString());
      }
    }

    const deg = Math.round(((thetaRad * 180) / Math.PI) % 360);
    const normalizedDeg = deg < 0 ? deg + 360 : deg;

    if (phaseReadoutRef.current) {
      phaseReadoutRef.current.textContent = `${normalizedDeg}°`;
    }
    if (distReadoutRef.current) {
      distReadoutRef.current.textContent = `${pos.solarDistanceAU.toFixed(2)} SA`;
    }
    if (zoneReadoutRef.current) {
      zoneReadoutRef.current.textContent = pos.inEclipseZone
        ? '▲ Zona Gerhana Besar'
        : '● Orbit Luar Normal';
      zoneReadoutRef.current.style.color = pos.inEclipseZone
        ? '#f43f5e'
        : 'var(--success)';
    }
    if (sliderRef.current) {
      sliderRef.current.value = String(normalizedDeg);
    }
  }, []);

  // Configure D3 Zoom & Pan
  useEffect(() => {
    const svgEl = svgRef.current;
    const zoomLayer = zoomLayerRef.current;
    if (!svgEl || !zoomLayer) return;

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.65, 3.2])
      .on('zoom', (event) => {
        d3.select(zoomLayer).attr('transform', event.transform.toString());
      });

    zoomBehaviorRef.current = zoom;
    d3.select(svgEl).call(zoom);

    return () => {
      d3.select(svgEl).on('.zoom', null);
    };
  }, []);

  // Smooth Keplerian orbital animation loop (zero React re-renders per frame)
  useEffect(() => {
    syncNibiruVisuals(thetaRef.current);
    if (!isPlaying) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Keplerian angular velocity boost near perihelion (theta ≈ 0)
      const speedFactor = 0.52 + 0.58 * Math.max(0, Math.cos(thetaRef.current));
      thetaRef.current =
        (thetaRef.current + dt * speedFactor) % (Math.PI * 2);

      syncNibiruVisuals(thetaRef.current);
      if (isPlayingRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, syncNibiruVisuals]);

  const handleScrubPhase = useCallback(
    (degValue: number) => {
      setIsPlaying(false);
      setPhaseDeg(degValue);
      thetaRef.current = (degValue * Math.PI) / 180;
      syncNibiruVisuals(thetaRef.current);
    },
    [syncNibiruVisuals],
  );

  const handleJumpPerihelion = useCallback(() => {
    handleScrubPhase(0);
    setSelectedId('nibiru');
  }, [handleScrubPhase]);

  const handleZoomBy = useCallback((factor: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(180)
      .call(zoomBehaviorRef.current.scaleBy, factor);
  }, []);

  const handleResetZoom = useCallback(() => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(220)
      .call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
  }, []);

  const initialPos = getNibiruPosition((phaseDeg * Math.PI) / 180);

  return (
    <div className="flex flex-1 flex-col gap-3.5 overflow-y-auto p-4 sm:p-5">
      {/* Telemetry & Simulation Control Strip */}
      <div
        className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Jeda Orbit' : 'Putar Orbit'}</span>
          </button>

          <button
            type="button"
            onClick={handleJumpPerihelion}
            className="rounded-xl px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors"
            style={{
              backgroundColor: 'var(--accent-soft)',
              border: '1px solid var(--accent)',
              color: 'var(--accent)',
            }}
          >
            Titik Gerhana Besar
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 font-mono text-[0.72rem] tabular-nums">
          <div>
            <span style={{color: 'var(--text-muted)'}}>FASE: </span>
            <span ref={phaseReadoutRef} className="font-bold">
              {phaseDeg}°
            </span>
          </div>
          <div>
            <span style={{color: 'var(--text-muted)'}}>JARAK SURYA: </span>
            <span ref={distReadoutRef} className="font-bold">
              {initialPos.solarDistanceAU.toFixed(2)} SA
            </span>
          </div>
          <span ref={zoneReadoutRef} className="font-sans font-bold">
            ● Orbit Luar Normal
          </span>
        </div>
      </div>

      {/* Main Split: D3 Orbital SVG Canvas + Telemetry Detail Card */}
      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
        {/* D3 Canvas */}
        <div
          className="relative overflow-hidden rounded-2xl lg:col-span-8"
          style={{
            backgroundColor: 'var(--bg-main)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Zoom HUD */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleZoomBy(1.25)}
              title="Perbesar Peta"
              aria-label="Perbesar Peta"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <ZoomIn size={14} />
            </button>
            <button
              type="button"
              onClick={() => handleZoomBy(0.8)}
              title="Perkecil Peta"
              aria-label="Perkecil Peta"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <ZoomOut size={14} />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              title="Reset Posisi Peta"
              aria-label="Reset Posisi Peta"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-main)',
              }}
            >
              <RotateCcw size={14} />
            </button>
          </div>

          <div
            className="pointer-events-none absolute bottom-2.5 left-3 z-10 text-[0.68rem]"
            style={{color: 'var(--text-muted)'}}
          >
            Geser atau gulir untuk zoom · Klik objek untuk inspeksi
          </div>

          <svg
            ref={svgRef}
            viewBox="-340 -205 680 410"
            className="h-[310px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]"
            role="img"
            aria-label="Diagram interaktif orbit elips Planet Nibiru dan peta pengamat kosmik"
          >
            <defs>
              <radialGradient id="sun-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g ref={zoomLayerRef}>
              {/* Concentric AU Grid Rings */}
              {gridRings.map((ring) => (
                <g key={ring.r}>
                  <circle
                    cx={0}
                    cy={0}
                    r={ring.r}
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth={0.8}
                    strokeDasharray="2 4"
                  />
                  <text
                    x={4}
                    y={-ring.r + 11}
                    fill="var(--text-muted)"
                    fontSize="8.5"
                    fontFamily="monospace"
                    opacity={0.75}
                  >
                    {ring.label}
                  </text>
                </g>
              ))}

              {/* Solar Radiation Belt (Perihelion Danger Zone) */}
              <circle
                cx={0}
                cy={0}
                r={RADIATION_BELT_RADIUS}
                fill="url(#sun-glow)"
                stroke="#f59e0b"
                strokeOpacity={0.45}
                strokeWidth={1}
                strokeDasharray="4 3"
              />

              {/* Earth Circular Orbit */}
              <path
                d={earthOrbitPath}
                fill="none"
                stroke="#38bdf8"
                strokeOpacity={selectedId === 'earth' ? 0.9 : 0.45}
                strokeWidth={selectedId === 'earth' ? 1.8 : 1.2}
              />

              {/* Nibiru Eccentric Elliptical Orbit */}
              <path
                d={nibiruOrbitPath}
                fill="none"
                stroke="#ef4444"
                strokeOpacity={selectedId === 'nibiru' ? 0.95 : 0.55}
                strokeWidth={selectedId === 'nibiru' ? 2 : 1.4}
                strokeDasharray="6 4"
              />

              {/* Cosmic Observer Telemetry Vectors */}
              {observerLinks.map((link) => (
                <path
                  key={link.id}
                  d={link.d}
                  fill="none"
                  stroke={link.color}
                  strokeOpacity={selectedId === link.sourceId ? 0.85 : 0.25}
                  strokeWidth={selectedId === link.sourceId ? 1.6 : 1}
                  strokeDasharray="3 4"
                />
              ))}

              {/* Dynamic Link from Anunnaki Colony to Animated Nibiru */}
              <path
                ref={nibiruLinkRef}
                fill="none"
                stroke="#fbbf24"
                strokeOpacity={
                  selectedId === 'anunnaki-colony' || selectedId === 'nibiru'
                    ? 0.75
                    : 0.25
                }
                strokeWidth={1.3}
                strokeDasharray="3 4"
              />

              {/* Static Celestial & Observer Nodes */}
              {COSMIC_NODES.filter((n) => n.id !== 'nibiru').map((node) => {
                const isSelected = selectedId === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(node.id);
                    }}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        r={node.radius + 6}
                        fill="none"
                        stroke={node.color}
                        strokeWidth={1.5}
                        strokeOpacity={0.85}
                      />
                    )}
                    <circle
                      r={node.radius}
                      fill={node.color}
                      fillOpacity={node.type === 'belt' ? 0.28 : 0.9}
                      stroke={node.color}
                      strokeWidth={1.5}
                    />
                    <circle r={Math.max(10, node.radius + 6)} fill="transparent" />
                    <text
                      y={node.radius + 13}
                      textAnchor="middle"
                      fill="var(--text-main)"
                      fontSize="9.5"
                      fontWeight={isSelected ? '700' : '600'}
                    >
                      {node.id === 'sun'
                        ? 'Matahari'
                        : node.id === 'earth'
                          ? 'Bumi'
                          : node.id === 'grey-orbit'
                            ? 'Sabuk Grey'
                            : node.id === 'pleiades'
                              ? 'Pleiades'
                              : node.id === 'anunnaki-colony'
                                ? 'Koloni Anunnaki'
                                : 'Celah Mantid'}
                    </text>
                  </g>
                );
              })}

              {/* Animated Planet Nibiru */}
              <g
                ref={nibiruGroupRef}
                transform={`translate(${initialPos.x}, ${initialPos.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId('nibiru');
                }}
                className="cursor-pointer"
              >
                {selectedId === 'nibiru' && (
                  <circle
                    r={18}
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth={1.5}
                    strokeOpacity={0.9}
                  />
                )}
                <ellipse
                  rx={16}
                  ry={5.5}
                  transform="rotate(-24)"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={1.3}
                  strokeOpacity={0.85}
                />
                <circle r={9.5} fill="#ef4444" stroke="#fca5a5" strokeWidth={1.2} />
                <circle r={18} fill="transparent" />
                <text
                  y={22}
                  textAnchor="middle"
                  fill="var(--accent)"
                  fontSize="10"
                  fontWeight="800"
                >
                  Nibiru
                </text>
              </g>
            </g>
          </svg>

          {/* Phase Scrubber Slider */}
          <div
            className="flex items-center gap-3 px-3.5 py-2.5"
            style={{borderTop: '1px solid var(--border-subtle)'}}
          >
            <label
              htmlFor="nibiru-phase-slider"
              className="text-[0.7rem] font-bold whitespace-nowrap"
              style={{color: 'var(--text-muted)'}}
            >
              Geser Posisi Orbit
            </label>
            <input
              id="nibiru-phase-slider"
              ref={sliderRef}
              type="range"
              min={0}
              max={360}
              defaultValue={phaseDeg}
              onChange={(e) => handleScrubPhase(Number(e.target.value))}
              className="w-full cursor-pointer accent-[var(--accent)]"
            />
          </div>
        </div>

        {/* Selected Node Inspector Panel */}
        <div
          className="flex flex-col justify-between gap-3 rounded-2xl p-4 lg:col-span-4"
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <div className="mb-2 flex items-center justify-between gap-2 text-[0.72rem]">
              <span
                className="inline-flex items-center gap-1.5 font-bold"
                style={{color: selectedNode.color}}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{backgroundColor: selectedNode.color}}
                />
                <span>{selectedNode.chapters}</span>
              </span>
              <span
                className="font-mono font-semibold tabular-nums"
                style={{color: 'var(--text-muted)'}}
              >
                {selectedNode.distanceLabel}
              </span>
            </div>

            <h4 className="m-0 text-base font-extrabold">{selectedNode.name}</h4>
            <p
              className="m-0 mt-0.5 text-xs font-bold"
              style={{color: 'var(--accent)'}}
            >
              {selectedNode.subtitle}
            </p>

            <div
              className="my-3 rounded-xl px-3 py-2 font-mono text-[0.7rem]"
              style={{
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {selectedNode.orbitMetric}
            </div>

            <p
              className="m-0 text-xs leading-relaxed"
              style={{color: 'var(--text-muted)'}}
            >
              {selectedNode.description}
            </p>
          </div>

          {/* Quick-Select Object Strip */}
          <div>
            <span
              className="mb-1.5 block text-[0.68rem] font-bold"
              style={{color: 'var(--text-muted)'}}
            >
              Pilih Objek Kosmik
            </span>
            <div className="flex flex-wrap gap-1.5">
              {COSMIC_NODES.map((node) => {
                const active = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className="rounded-lg px-2.5 py-1 text-[0.7rem] font-bold transition-colors"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-soft)'
                        : 'var(--bg-surface)',
                      border: `1px solid ${
                        active ? 'var(--accent)' : 'var(--border-subtle)'
                      }`,
                      color: active ? 'var(--accent)' : 'var(--text-main)',
                    }}
                  >
                    {node.id === 'sun'
                      ? 'Matahari'
                      : node.id === 'nibiru'
                        ? 'Nibiru'
                        : node.id === 'earth'
                          ? 'Bumi'
                          : node.id === 'grey-orbit'
                            ? 'Sabuk Grey'
                            : node.id === 'pleiades'
                              ? 'Pleiades'
                              : node.id === 'anunnaki-colony'
                                ? 'Koloni Anunnaki'
                                : 'Mantid'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default OrbitMapPanel;

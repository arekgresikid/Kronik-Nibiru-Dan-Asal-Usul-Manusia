import {memo, useCallback, useState} from 'react';
import {Check, Copy, Download} from 'lucide-react';

export const OgCardPreview = memo(function OgCardPreview() {
  const [copiedMeta, setCopiedMeta] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleCopyShareSummary = useCallback(async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const text = `Kronik Nibiru & Asal-Usul Manusia – Epik Kosmik\nTelusuri epik kosmik 15 bab tentang planet Nibiru, proyek penciptaan manusia, kebangkitan peradaban kuno, dan pengamat galaksi. Ditulis oleh Arif Tirtana.\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMeta(true);
      window.setTimeout(() => setCopiedMeta(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  }, []);

  const handleDownloadPng = useCallback(async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Gagal memuat og-image.svg'));
        img.src = '/og-image.svg';
      });

      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 630;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, 1200, 630);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/png', 1),
      );
      if (!blob) return;

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'kronik-nibiru-og-image-1200x630.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Fallback: direct SVG download if canvas export fails
      const link = document.createElement('a');
      link.href = '/og-image.svg';
      link.download = 'kronik-nibiru-og-image.svg';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      setIsDownloading(false);
    }
  }, [isDownloading]);

  return (
    <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-5">
      {/* Pure CSS 1200:630 OpenGraph Card */}
      <div
        className="relative aspect-[1200/630] w-full overflow-hidden rounded-2xl p-5 sm:p-8"
        style={{
          background:
            'radial-gradient(circle at 82% 28%, rgba(245, 158, 11, 0.2), transparent 52%), linear-gradient(145deg, #0b0e14 0%, #141a26 100%)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 20px 50px -15px rgba(0, 0, 0, 0.65)',
        }}
      >
        {/* Inner Archival Frame */}
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl p-4 sm:p-7"
          style={{
            backgroundColor: 'rgba(19, 24, 34, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* CSS Orbital Ring Artwork */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-8 h-52 w-52 sm:top-4 sm:right-6 sm:h-64 sm:w-64"
          >
            {/* Outer Dashed Ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{border: '1px dashed rgba(245, 158, 11, 0.28)'}}
            />
            {/* Earth Circular Orbit */}
            <div
              className="absolute inset-9 rounded-full"
              style={{border: '1px solid rgba(56, 189, 248, 0.42)'}}
            >
              <span
                className="absolute -top-1.5 right-7 h-3 w-3 rounded-full"
                style={{backgroundColor: '#38bdf8'}}
              />
            </div>
            {/* Nibiru Eccentric Elliptical Orbit */}
            <div
              className="absolute top-1/2 left-1/2 h-28 w-56 -translate-x-1/2 -translate-y-1/2 -rotate-[18deg] rounded-full sm:h-32 sm:w-64"
              style={{border: '1.5px dashed rgba(239, 68, 68, 0.5)'}}
            >
              <span
                className="absolute bottom-1 left-2 h-3.5 w-3.5 rounded-full"
                style={{
                  backgroundColor: '#ef4444',
                  boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.25)',
                }}
              />
            </div>
            {/* Central Star */}
            <div
              className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, #fde68a 0%, #f59e0b 65%, #b45309 100%)',
              }}
            />
          </div>

          {/* Card Content */}
          <div className="relative z-10 max-w-[72%]">
            <span
              className="block text-[0.65rem] font-extrabold tracking-[0.2em] sm:text-xs"
              style={{color: '#f59e0b'}}
            >
              ARSIP KOSMIK · 4 ERA · 15 BAB UTUH
            </span>
            <h4
              className="mt-2 mb-2 text-lg leading-tight font-bold sm:mt-3 sm:text-3xl md:text-4xl"
              style={{
                fontFamily: 'var(--font-serif)',
                color: '#f1f5f9',
              }}
            >
              Kronik Nibiru &amp; Asal-Usul Manusia
            </h4>
            <p
              className="m-0 line-clamp-2 text-[0.72rem] leading-relaxed sm:text-sm"
              style={{color: '#94a3b8'}}
            >
              Dari kehancuran langit Nibiru, inkubasi tanpa pusar, kebangkitan
              peradaban sungai purba, hingga para pengamat di balik bintang.
            </p>
          </div>

          {/* Card Footer Strip */}
          <div
            className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 text-[0.68rem] sm:pt-4 sm:text-xs"
            style={{borderTop: '1px solid rgba(255, 255, 255, 0.12)'}}
          >
            <span className="font-semibold" style={{color: '#cbd5e1'}}>
              Narasi Suara · Peta Orbit D3 · Kartu Kutipan
            </span>
            <span className="font-bold" style={{color: '#f59e0b'}}>
              Ditulis oleh Arif Tirtana · ariftirtana.my.id
            </span>
          </div>
        </div>
      </div>

      {/* Metadata Summary & Actions */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3"
        style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="min-w-0 flex-1">
          <div className="text-xs font-extrabold">
            Pratinjau Kartu Sosial OpenGraph (1200 × 630)
          </div>
          <p
            className="m-0 mt-0.5 truncate text-[0.72rem]"
            style={{color: 'var(--text-muted)'}}
          >
            Meta description &amp; tag <code>og:image</code> aktif di{' '}
            <code>/og-image.svg</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyShareSummary}
            className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-main)',
            }}
          >
            {copiedMeta ? <Check size={14} /> : <Copy size={14} />}
            <span>{copiedMeta ? 'Ringkasan Disalin' : 'Salin Tautan & Meta'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap transition-transform duration-150 active:scale-95 disabled:opacity-50"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-contrast)',
            }}
          >
            <Download size={14} />
            <span>Unduh OG PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
});

export default OgCardPreview;

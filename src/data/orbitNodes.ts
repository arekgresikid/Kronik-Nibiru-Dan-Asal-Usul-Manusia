export type CosmicNodeType = 'star' | 'planet' | 'observer' | 'belt';

export interface CosmicNode {
  id: string;
  name: string;
  subtitle: string;
  type: CosmicNodeType;
  chapters: string;
  distanceLabel: string;
  orbitMetric: string;
  description: string;
  /** Fixed SVG coordinates for non-animated nodes, or base position */
  x: number;
  y: number;
  radius: number;
  color: string;
  /** Optional connection target ID (e.g. 'earth') */
  linkTo?: string;
}

export const NIBIRU_ORBIT_PARAMS = {
  /** Focal offset so Sun sits at (0, 0) while perihelion grazes the radiation belt */
  cx: -140,
  cy: 0,
  rx: 178,
  ry: 104,
  rotationDeg: -10,
} as const;

export const EARTH_ORBIT_RADIUS = 74;
export const RADIATION_BELT_RADIUS = 44;

export const COSMIC_NODES: readonly CosmicNode[] = [
  {
    id: 'sun',
    name: 'Bintang Pusat & Sabuk Radiasi',
    subtitle: 'Zona Gerhana Besar',
    type: 'star',
    chapters: 'Bab 1, 6',
    distanceLabel: '0.00 SA',
    orbitMetric: 'Titik Fokus · Suhu Ekstrem',
    description:
      'Saat Nibiru melintas di perihelion dekat sabuk radiasi bintangnya (Gerhana Besar), badai partikel bermuatan tinggi menghantam atmosfer Nibiru dan memutus komunikasi antarbintang menuju Bumi.',
    x: 0,
    y: 0,
    radius: 17,
    color: '#f59e0b',
  },
  {
    id: 'nibiru',
    name: 'Planet Nibiru',
    subtitle: 'Orbit Lonjong Eksentrik (Anunnaki)',
    type: 'planet',
    chapters: 'Bab 1–3, 6, 11',
    distanceLabel: '0.45 – 3.85 SA',
    orbitMetric: 'Eksentrisitas e = 0.68 · Periode 3.600 Siklus',
    description:
      'Planet raksasa berorbit lonjong dengan atmosfer sekarat dan medan magnet melemah. Membutuhkan partikel emas terionisasi dari Bumi untuk membentuk perisai stratosfer penolak radiasi kosmik.',
    x: 0,
    y: 0,
    radius: 11,
    color: '#ef4444',
  },
  {
    id: 'earth',
    name: 'Bumi (Proyek Lembah Emas)',
    subtitle: 'Mesopotamia, Afrika & Palung Samudra',
    type: 'planet',
    chapters: 'Bab 2–16',
    distanceLabel: '1.00 SA',
    orbitMetric: 'Orbit Sirkular · Gravitasi Tinggi',
    description:
      'Lokasi instalasi pemurnian emas Enki, pemberontakan kaum Igigi pimpinan We-ila, laboratorium inkubasi amber Manusia Pertama Tanpa Pusar, kebangkitan kota dan tradisi iman modern, serta terowongan geotermal Peradaban Reptilian.',
    x: 52,
    y: -52,
    radius: 8.5,
    color: '#38bdf8',
  },
  {
    id: 'grey-orbit',
    name: 'Sabuk Pengawas Bangsa Grey',
    subtitle: 'Orbit Tinggi & Sisi Gelap Bulan',
    type: 'belt',
    chapters: 'Bab 11, 13, 14',
    distanceLabel: '1.02 SA (Lokal)',
    orbitMetric: '3 Kasta · Grey Abu, Hijau, Biru',
    description:
      'Menjaga zona terlarang antariksa Bumi dengan wahana senyap (Abu-abu), meredam jaringan elektromagnetik kota (Hijau), dan memindai kesadaran kolektif melalui kristal pemikir (Biru).',
    x: 118,
    y: -84,
    radius: 7,
    color: '#34d399',
    linkTo: 'earth',
  },
  {
    id: 'pleiades',
    name: 'Gugus Bintang Pleiades',
    subtitle: 'Peradaban Cahaya Pleiadian',
    type: 'observer',
    chapters: 'Bab 11–14',
    distanceLabel: '444 Tahun Cahaya',
    orbitMetric: 'Energi Titik-Nol · Bebas Limbah',
    description:
      'Bangsa tinggi berwajah tenang yang telah melampaui perang dan bahan bakar fosil jutaan tahun lalu. Saat memeriksa ladang Bumi di fajar pagi, sosok mereka kerap dipandang manusia sebagai malaikat utusan Tuhan.',
    x: -245,
    y: -145,
    radius: 9.5,
    color: '#60a5fa',
    linkTo: 'earth',
  },
  {
    id: 'anunnaki-colony',
    name: 'Koloni Luar Anunnaki',
    subtitle: 'Sistem Bintang Tetangga',
    type: 'observer',
    chapters: 'Bab 11, 12, 13, 16',
    distanceLabel: '4.2 – 11.8 Tahun Cahaya',
    orbitMetric: 'Arsip Proyek Lembah Emas',
    description:
      'Sisa peradaban Nibiru yang bertahan pasca-Gerhana Besar. Mereka memantau brankas bank sentral manusia sekaligus menangkap gema doa miliaran manusia modern yang telah memuja penciptanya sebagai penghuni takhta langit.',
    x: -260,
    y: 120,
    radius: 8.5,
    color: '#fbbf24',
    linkTo: 'nibiru',
  },
  {
    id: 'mantid-rift',
    name: 'Celah Dimensi Entitas Mantid',
    subtitle: 'Resonansi Lintas Ruang-Waktu',
    type: 'observer',
    chapters: 'Bab 11–14',
    distanceLabel: 'Non-Lokal (Dimensi)',
    orbitMetric: 'Telepati Lintas Galaksi',
    description:
      'Entitas energi cerdas menyerupai siluet belalang sembah yang tidak peduli pada logam maupun roket—memantau percikan kesadaran Enki saat doa dan pencarian spiritual manusia melampaui bayangan Anunnaki.',
    x: 235,
    y: 125,
    radius: 8.5,
    color: '#a78bfa',
    linkTo: 'earth',
  },
];

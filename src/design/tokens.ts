export interface PastelSwatch {
  id: string;
  nameEn: string;
  nameAr: string;
  hex: string;
  /** Light-mode card surface (exact swatch for pastels, soft paper tint for ultra-vivid swatches) */
  surfaceLight: string;
  /** Dark-mode card surface preserving the swatch hue cleanly on pure black shell */
  surfaceDark: string;
  /** Vibrant font / counter / progress accent drawn directly from the attached palette */
  accentLight: string;
  accentDark: string;
  /** High-contrast readable body ink */
  inkLight: string;
  inkDark: string;
  borderLight: string;
  borderDark: string;
}

/**
 * ALL 36 EXACT SWATCHES EXTRACTED VERBATIM FROM THE ATTACHED PALETTE (__fbd1e935.jpeg)
 * Used across Adhkar cards, colored Arabic typography accents, counters, and completion art
 * while keeping the surrounding app shell strictly Apple Black & White.
 */
export const PALETTE_SWATCHES: PastelSwatch[] = [
  {
    id: 'sand-castle',
    nameEn: 'Sand Castle',
    nameAr: 'رملي دافئ',
    hex: '#FFEFDD',
    surfaceLight: '#FFEFDD',
    surfaceDark: '#262019',
    accentLight: '#F0774F', // papaya
    accentDark: '#FFEFDD',
    inkLight: '#2A1D12',
    inkDark: '#FFEFDD',
    borderLight: 'rgba(240, 119, 79, 0.22)',
    borderDark: 'rgba(255, 239, 221, 0.18)',
  },
  {
    id: 'ocean-breeze',
    nameEn: 'Ocean Breeze',
    nameAr: 'نسيم المحيط',
    hex: '#A0C7DF',
    surfaceLight: '#A0C7DF',
    surfaceDark: '#16232B',
    accentLight: '#4D6FF4', // blueberry
    accentDark: '#A0C7DF',
    inkLight: '#0B2333',
    inkDark: '#ECF5FF',
    borderLight: 'rgba(11, 35, 51, 0.15)',
    borderDark: 'rgba(160, 199, 223, 0.22)',
  },
  {
    id: 'cotton-candy-sky',
    nameEn: 'Cotton Candy Sky',
    nameAr: 'سماء وردية',
    hex: '#FEBED5',
    surfaceLight: '#FEBED5',
    surfaceDark: '#2C1B23',
    accentLight: '#E14C70', // dragonfruit
    accentDark: '#FEBED5',
    inkLight: '#3B0E1D',
    inkDark: '#FEBED5',
    borderLight: 'rgba(225, 76, 112, 0.22)',
    borderDark: 'rgba(254, 190, 213, 0.22)',
  },
  {
    id: 'eucalyptus',
    nameEn: 'Eucalyptus',
    nameAr: 'أوكالبتوس',
    hex: '#CCE0AD',
    surfaceLight: '#CCE0AD',
    surfaceDark: '#1B2516',
    accentLight: '#2E5C00',
    accentDark: '#CCE0AD',
    inkLight: '#172E08',
    inkDark: '#E1E5C7',
    borderLight: 'rgba(23, 46, 8, 0.16)',
    borderDark: 'rgba(204, 224, 173, 0.22)',
  },
  {
    id: 'wisteria',
    nameEn: 'Wisteria',
    nameAr: 'ويستيريا',
    hex: '#ECDFF7',
    surfaceLight: '#ECDFF7',
    surfaceDark: '#231D2D',
    accentLight: '#4D6FF4', // blueberry
    accentDark: '#C49EE8', // lavender
    inkLight: '#28173F',
    inkDark: '#ECDFF7',
    borderLight: 'rgba(196, 158, 232, 0.35)',
    borderDark: 'rgba(236, 223, 247, 0.2)',
  },
  {
    id: 'lemon',
    nameEn: 'Lemon',
    nameAr: 'ليموني ناعم',
    hex: '#FAECA2',
    surfaceLight: '#FAECA2',
    surfaceDark: '#292514',
    accentLight: '#FF6632', // tangerine
    accentDark: '#FFC900', // golden hour
    inkLight: '#362B00',
    inkDark: '#FAECA2',
    borderLight: 'rgba(54, 43, 0, 0.15)',
    borderDark: 'rgba(250, 236, 162, 0.22)',
  },
  {
    id: 'mint',
    nameEn: 'Mint',
    nameAr: 'نعناعي',
    hex: '#BEDEDA',
    surfaceLight: '#BEDEDA',
    surfaceDark: '#162624',
    accentLight: '#135750',
    accentDark: '#BEDEDA',
    inkLight: '#0B332E',
    inkDark: '#EBF7FF',
    borderLight: 'rgba(11, 51, 46, 0.15)',
    borderDark: 'rgba(190, 222, 218, 0.22)',
  },
  {
    id: 'rose',
    nameEn: 'Rose',
    nameAr: 'وردي دافئ',
    hex: '#FDE9D2',
    surfaceLight: '#FDE9D2',
    surfaceDark: '#2A2018',
    accentLight: '#E14C70', // dragonfruit
    accentDark: '#FFA08E', // ranunculus
    inkLight: '#3A1F0C',
    inkDark: '#FDE9D2',
    borderLight: 'rgba(225, 76, 112, 0.2)',
    borderDark: 'rgba(253, 233, 210, 0.2)',
  },
  {
    id: 'lavender',
    nameEn: 'Lavender',
    nameAr: 'لافندر',
    hex: '#C49EE8',
    surfaceLight: '#C49EE8',
    surfaceDark: '#241B30',
    accentLight: '#361361',
    accentDark: '#ECDFF7',
    inkLight: '#200B3D',
    inkDark: '#ECDFF7',
    borderLight: 'rgba(32, 11, 61, 0.16)',
    borderDark: 'rgba(196, 158, 232, 0.26)',
  },
  {
    id: 'stock',
    nameEn: 'Stock',
    nameAr: 'خوخي ناعم',
    hex: '#FFCFAF',
    surfaceLight: '#FFCFAF',
    surfaceDark: '#2B1F17',
    accentLight: '#C93C10',
    accentDark: '#FF9777',
    inkLight: '#3E1706',
    inkDark: '#FFEFDD',
    borderLight: 'rgba(62, 23, 6, 0.16)',
    borderDark: 'rgba(255, 207, 175, 0.22)',
  },
  {
    id: 'ocean-air',
    nameEn: 'Ocean Air',
    nameAr: 'هواء المحيط',
    hex: '#ECF5FF',
    surfaceLight: '#ECF5FF',
    surfaceDark: '#16202B',
    accentLight: '#4D6FF4', // blueberry
    accentDark: '#54ADD4', // atlantic blue
    inkLight: '#0C2545',
    inkDark: '#ECF5FF',
    borderLight: 'rgba(77, 111, 244, 0.2)',
    borderDark: 'rgba(236, 245, 255, 0.18)',
  },
  {
    id: 'watermelon',
    nameEn: 'Watermelon',
    nameAr: 'بطيخي',
    hex: '#FFAEB4',
    surfaceLight: '#FFAEB4',
    surfaceDark: '#2D191D',
    accentLight: '#8E122F',
    accentDark: '#FFAEB4',
    inkLight: '#3F0916',
    inkDark: '#FFF6F3',
    borderLight: 'rgba(63, 9, 22, 0.16)',
    borderDark: 'rgba(255, 174, 180, 0.24)',
  },
  {
    id: 'sage',
    nameEn: 'Sage',
    nameAr: 'مريمي',
    hex: '#E1E5C7',
    surfaceLight: '#E1E5C7',
    surfaceDark: '#202318',
    accentLight: '#466900',
    accentDark: '#E1E5C7',
    inkLight: '#232B0F',
    inkDark: '#E1E5C7',
    borderLight: 'rgba(35, 43, 15, 0.15)',
    borderDark: 'rgba(225, 229, 199, 0.2)',
  },
  {
    id: 'tangerine-soft',
    nameEn: 'Tangerine',
    nameAr: 'يوسفي ناعم',
    hex: '#FF9777',
    surfaceLight: '#FF9777',
    surfaceDark: '#2E1C16',
    accentLight: '#5C1804',
    accentDark: '#FF9777',
    inkLight: '#380E02',
    inkDark: '#FFF6F3',
    borderLight: 'rgba(56, 14, 2, 0.16)',
    borderDark: 'rgba(255, 151, 119, 0.24)',
  },
  {
    id: 'seastone',
    nameEn: 'Seastone',
    nameAr: 'أزرق حجري',
    hex: '#8F9ECE',
    surfaceLight: '#8F9ECE',
    surfaceDark: '#1B1F2E',
    accentLight: '#1B254D',
    accentDark: '#8F9ECE',
    inkLight: '#111838',
    inkDark: '#ECF5FF',
    borderLight: 'rgba(17, 24, 56, 0.16)',
    borderDark: 'rgba(143, 158, 206, 0.25)',
  },
  {
    id: 'morning-dew-sand',
    nameEn: 'Morning Dew',
    nameAr: 'ندى الصباح',
    hex: '#F3E0C5',
    surfaceLight: '#F3E0C5',
    surfaceDark: '#262017',
    accentLight: '#8A5224',
    accentDark: '#F3E0C5',
    inkLight: '#362412',
    inkDark: '#FFF9F0',
    borderLight: 'rgba(54, 36, 18, 0.15)',
    borderDark: 'rgba(243, 224, 197, 0.2)',
  },
  {
    id: 'atlantic-blue',
    nameEn: 'Atlantic Blue',
    nameAr: 'أزرق أطلسي',
    hex: '#54ADD4',
    surfaceLight: '#54ADD4',
    surfaceDark: '#12242E',
    accentLight: '#072A3B',
    accentDark: '#54ADD4',
    inkLight: '#051F2C',
    inkDark: '#EBF7FF',
    borderLight: 'rgba(5, 31, 44, 0.18)',
    borderDark: 'rgba(84, 173, 212, 0.28)',
  },
  {
    id: 'magnolia',
    nameEn: 'Magnolia',
    nameAr: 'ماغنوليا',
    hex: '#FFF6F3',
    surfaceLight: '#FFF6F3',
    surfaceDark: '#261D1C',
    accentLight: '#FF5099', // snapdragon
    accentDark: '#F38EAE', // cotton candy
    inkLight: '#2E1418',
    inkDark: '#FFF6F3',
    borderLight: 'rgba(255, 80, 153, 0.2)',
    borderDark: 'rgba(255, 246, 243, 0.18)',
  },
  {
    id: 'keylime-pie',
    nameEn: 'Keylime Pie',
    nameAr: 'ليمون أخضر',
    hex: '#E9EF63',
    surfaceLight: '#E9EF63',
    surfaceDark: '#252811',
    accentLight: '#313800',
    accentDark: '#E9EF63',
    inkLight: '#232800',
    inkDark: '#F6FAC8',
    borderLight: 'rgba(35, 40, 0, 0.16)',
    borderDark: 'rgba(233, 239, 99, 0.25)',
  },
  {
    id: 'cotton-candy',
    nameEn: 'Cotton Candy',
    nameAr: 'غزل البنات',
    hex: '#F38EAE',
    surfaceLight: '#F38EAE',
    surfaceDark: '#2D1821',
    accentLight: '#590C26',
    accentDark: '#F38EAE',
    inkLight: '#3B0718',
    inkDark: '#FFF6F3',
    borderLight: 'rgba(59, 7, 24, 0.16)',
    borderDark: 'rgba(243, 142, 174, 0.25)',
  },
  {
    id: 'golden-hour',
    nameEn: 'Golden Hour',
    nameAr: 'الساعة الذهبية',
    hex: '#FFC900',
    surfaceLight: '#FFC900',
    surfaceDark: '#2A2208',
    accentLight: '#4A3300',
    accentDark: '#FFC900',
    inkLight: '#2B1D00',
    inkDark: '#FFF2B2',
    borderLight: 'rgba(43, 29, 0, 0.16)',
    borderDark: 'rgba(255, 201, 0, 0.28)',
  },
  {
    id: 'morning-dew-sky',
    nameEn: 'Morning Dew Sky',
    nameAr: 'ندى السماء',
    hex: '#EBF7FF',
    surfaceLight: '#EBF7FF',
    surfaceDark: '#16222B',
    accentLight: '#54ADD4', // atlantic blue
    accentDark: '#A0C7DF',
    inkLight: '#0A2738',
    inkDark: '#EBF7FF',
    borderLight: 'rgba(84, 173, 212, 0.25)',
    borderDark: 'rgba(235, 247, 255, 0.18)',
  },
  {
    id: 'ranunculus',
    nameEn: 'Ranunculus',
    nameAr: 'شقائق النعمان',
    hex: '#FFA08E',
    surfaceLight: '#FFA08E',
    surfaceDark: '#2E1B18',
    accentLight: '#661507',
    accentDark: '#FFA08E',
    inkLight: '#3D0B03',
    inkDark: '#FFF6F3',
    borderLight: 'rgba(61, 11, 3, 0.16)',
    borderDark: 'rgba(255, 160, 142, 0.25)',
  },
  {
    id: 'vanilla',
    nameEn: 'Vanilla',
    nameAr: 'فانيليا',
    hex: '#FFF9F0',
    surfaceLight: '#FFF9F0',
    surfaceDark: '#24211B',
    accentLight: '#FFAF22', // dafodil
    accentDark: '#FAECA2',
    inkLight: '#261E10',
    inkDark: '#FFF9F0',
    borderLight: 'rgba(255, 175, 34, 0.26)',
    borderDark: 'rgba(255, 249, 240, 0.18)',
  },
  {
    id: 'honey',
    nameEn: 'Honey',
    nameAr: 'عسلي',
    hex: '#F5C817',
    surfaceLight: '#F5C817',
    surfaceDark: '#2A220A',
    accentLight: '#4A3800',
    accentDark: '#F5C817',
    inkLight: '#2B2000',
    inkDark: '#FAECA2',
    borderLight: 'rgba(43, 32, 0, 0.16)',
    borderDark: 'rgba(245, 200, 23, 0.28)',
  },
  {
    id: 'clay',
    nameEn: 'Clay',
    nameAr: 'طيني دافئ',
    hex: '#C7976F',
    surfaceLight: '#C7976F',
    surfaceDark: '#261D15',
    accentLight: '#38200D',
    accentDark: '#F3E0C5',
    inkLight: '#261406',
    inkDark: '#F3E0C5',
    borderLight: 'rgba(38, 20, 6, 0.18)',
    borderDark: 'rgba(199, 151, 111, 0.28)',
  },
  {
    id: 'lychee',
    nameEn: 'Lychee',
    nameAr: 'ليتشي',
    hex: '#FFEFDD',
    surfaceLight: '#FFEFDD',
    surfaceDark: '#251F19',
    accentLight: '#E14C70',
    accentDark: '#FFAEB4',
    inkLight: '#2E1812',
    inkDark: '#FFEFDD',
    borderLight: 'rgba(225, 76, 112, 0.2)',
    borderDark: 'rgba(255, 239, 221, 0.18)',
  },
  {
    id: 'papaya',
    nameEn: 'Papaya',
    nameAr: 'بابايا',
    hex: '#F0774F',
    surfaceLight: '#F0774F',
    surfaceDark: '#2F1912',
    accentLight: '#3D1103',
    accentDark: '#FF9777',
    inkLight: '#290A01',
    inkDark: '#FFE4DB',
    borderLight: 'rgba(41, 10, 1, 0.18)',
    borderDark: 'rgba(240, 119, 79, 0.3)',
  },
  {
    id: 'dragonfruit',
    nameEn: 'Dragonfruit',
    nameAr: 'فاكهة التنين',
    hex: '#E14C70',
    surfaceLight: '#E14C70',
    surfaceDark: '#2E121B',
    accentLight: '#FFF6F3',
    accentDark: '#FEBED5',
    inkLight: '#FFFFFF',
    inkDark: '#FFE5EC',
    borderLight: 'rgba(255, 255, 255, 0.24)',
    borderDark: 'rgba(225, 76, 112, 0.35)',
  },
  {
    id: 'linen',
    nameEn: 'Linen',
    nameAr: 'كتان ناصع',
    hex: '#FFFCFC',
    surfaceLight: '#FFFCFC',
    surfaceDark: '#201E22',
    accentLight: '#4D6FF4', // blueberry
    accentDark: '#C49EE8',
    inkLight: '#141416',
    inkDark: '#FFFCFC',
    borderLight: 'rgba(0, 0, 0, 0.1)',
    borderDark: 'rgba(255, 252, 252, 0.16)',
  },
  {
    id: 'clover',
    nameEn: 'Clover',
    nameAr: 'برسيم أخضر',
    hex: '#81BC00',
    surfaceLight: '#81BC00',
    surfaceDark: '#1C2609',
    accentLight: '#172600',
    accentDark: '#CCE0AD',
    inkLight: '#121E00',
    inkDark: '#E9F5CC',
    borderLight: 'rgba(18, 30, 0, 0.18)',
    borderDark: 'rgba(129, 188, 0, 0.3)',
  },
  {
    id: 'tangerine-vivid',
    nameEn: 'Tangerine Vivid',
    nameAr: 'يوسفي زاهي',
    hex: '#FF6632',
    surfaceLight: '#FF6632',
    surfaceDark: '#2F160E',
    accentLight: '#FFFFFF',
    accentDark: '#FFCFAF',
    inkLight: '#FFFFFF',
    inkDark: '#FFE7DF',
    borderLight: 'rgba(255, 255, 255, 0.24)',
    borderDark: 'rgba(255, 102, 50, 0.35)',
  },
  {
    id: 'gerber',
    nameEn: 'Gerber',
    nameAr: 'جيربيرا',
    hex: '#F97747',
    surfaceLight: '#F97747',
    surfaceDark: '#2E1810',
    accentLight: '#360E00',
    accentDark: '#FFCFAF',
    inkLight: '#260800',
    inkDark: '#FFE6DC',
    borderLight: 'rgba(38, 8, 0, 0.16)',
    borderDark: 'rgba(249, 119, 71, 0.3)',
  },
  {
    id: 'blueberry',
    nameEn: 'Blueberry',
    nameAr: 'توت أزرق',
    hex: '#4D6FF4',
    surfaceLight: '#4D6FF4',
    surfaceDark: '#141B36',
    accentLight: '#FFFFFF',
    accentDark: '#A0C7DF',
    inkLight: '#FFFFFF',
    inkDark: '#E5ECFF',
    borderLight: 'rgba(255, 255, 255, 0.22)',
    borderDark: 'rgba(77, 111, 244, 0.35)',
  },
  {
    id: 'dafodil',
    nameEn: 'Dafodil',
    nameAr: 'نرجس',
    hex: '#FFAF22',
    surfaceLight: '#FFAF22',
    surfaceDark: '#2B1F0A',
    accentLight: '#3D2500',
    accentDark: '#FFAF22',
    inkLight: '#291800',
    inkDark: '#FFECC7',
    borderLight: 'rgba(41, 24, 0, 0.16)',
    borderDark: 'rgba(255, 175, 34, 0.3)',
  },
  {
    id: 'snapdragon',
    nameEn: 'Snapdragon',
    nameAr: 'فم السمكة',
    hex: '#FF5099',
    surfaceLight: '#FF5099',
    surfaceDark: '#2F121F',
    accentLight: '#FFFFFF',
    accentDark: '#FEBED5',
    inkLight: '#FFFFFF',
    inkDark: '#FFE3EE',
    borderLight: 'rgba(255, 255, 255, 0.24)',
    borderDark: 'rgba(255, 80, 153, 0.35)',
  },
];

export const SWATCH_BY_ID: Record<string, PastelSwatch> = Object.fromEntries(
  PALETTE_SWATCHES.map((s) => [s.id, s])
);

export function getSwatchForCard(index: number, _period?: 'morning' | 'evening'): PastelSwatch {
  return PALETTE_SWATCHES[index % PALETTE_SWATCHES.length];
}

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [0, 0, 0];
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function getRelativeLum(hex: string): number {
  const [r, g, b] = hexToRgbTuple(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function getContrastRatio(hexA: string, hexB: string): number {
  const l1 = Math.max(getRelativeLum(hexA), getRelativeLum(hexB));
  const l2 = Math.min(getRelativeLum(hexA), getRelativeLum(hexB));
  return (l1 + 0.05) / (l2 + 0.05);
}

function rgbToHslChroma(r: number, g: number, b: number): [number, number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const chroma = max - min;
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (chroma > 0) {
    s = l > 0.5 ? chroma / (2 - max - min) : chroma / (max + min);
    if (max === rn) h = (gn - bn) / chroma + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / chroma + 2;
    else h = (rn - gn) / chroma + 4;
    h *= 60;
  }
  return [h, s * 100, l * 100, chroma * 100];
}

function hslToHex(h: number, s: number, l: number): string {
  const sn = s / 100;
  const ln = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n: number) =>
    Math.round(255 * (ln - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))));
  return `#${[f(0), f(8), f(4)].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * Returns a readable darker shade sharing the exact hue of the given card background hex.
 * Uses white only on deep/dark cards where white reads markedly stronger.
 */
export function getDarkerCardShade(hex: string): string {
  const bgLum = getRelativeLum(hex);
  const [r, g, b] = hexToRgbTuple(hex);
  const [h, s, l, chroma] = rgbToHslChroma(r, g, b);

  // Keep near-white low-chroma swatches tasteful instead of over-saturating faint hue noise
  const targetS =
    chroma < 3 ? 12 : chroma < 8 ? Math.min(s, 38) : Math.min(Math.max(s, 56), 86);
  let targetL = Math.max(14, Math.min(l - 26, 46));
  let candidate = hslToHex(h, targetS, targetL);

  while (getContrastRatio(hex, candidate) < 4.7 && targetL > 10) {
    targetL -= 2;
    candidate = hslToHex(h, targetS, targetL);
  }

  if (bgLum < 0.25 && getContrastRatio(hex, '#FFFFFF') >= 3.2) {
    return '#FFFFFF';
  }
  return candidate;
}


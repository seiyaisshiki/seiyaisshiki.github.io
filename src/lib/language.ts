export const navigation = [
  { path: '', en: 'Home', ja: 'ホーム' },
  { path: 'research/', en: 'Research', ja: '研究' },
  { path: 'publications/', en: 'Publications', ja: '論文' },
  { path: 'presentations/', en: 'Presentations', ja: '学会発表' },
  { path: 'vlog/', en: 'Vlog', ja: 'Vlog' },
  { path: 'cv/', en: 'CV', ja: '経歴' },
  { path: 'contact/', en: 'Contact', ja: '連絡先' },
] as const;

export type Language = 'en' | 'ja';

export function localizedPath(language: Language, path = '') {
  return language === 'ja' ? `ja/${path}` : path;
}

/**
 * A filter value written as a hashtag: no spaces, each word capitalised,
 * existing capitals kept ("Savannah USA" → "#SavannahUSA", "M.Arch SCAD" →
 * "#MArchSCAD", "under construction" → "#UnderConstruction"). A year range
 * keeps its dash ("2026–2027" → "#2026–2027").
 *
 * This is display only. The value a tag searches for is always the original
 * label, carried separately (data-qs / data-filter-value).
 */
export function toHashtag(label: unknown): string {
  const words = String(label ?? '')
    .normalize('NFKC')
    .replace(/(\d)\s*[-–—]\s*(?=\d)/g, '$1–')
    .replace(/['’]/g, '')
    .split(/[^\p{L}\p{N}–]+/u)
    .filter(Boolean);
  return '#' + words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
}

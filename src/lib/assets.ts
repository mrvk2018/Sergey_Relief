/** Public folder paths with Vite `base` (GitHub Pages project site). */
export function publicAsset(path: string): string {
  const clean = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
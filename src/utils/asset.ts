const CDN_URL = (import.meta.env.VITE_CDN_URL || '').replace(/\/$/, '');

/**
 * Returns full asset URL taking into account Cloudflare R2 / CDN environment variable VITE_CDN_URL.
 * If VITE_CDN_URL is not set, returns local relative path.
 */
export function assetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${CDN_URL}${cleanPath}`;
}

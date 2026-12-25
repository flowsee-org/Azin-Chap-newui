/**
 * Server-side bridge to the headless CMS (Azin-Chap-CMS).
 * Every helper returns `null` when the CMS is not configured or unreachable so
 * route handlers can transparently fall back to their local database logic.
 */
export const CMS_URL = (process.env.CMS_URL || process.env.CMS_PUBLIC_URL || '').replace(/\/$/, '');

export async function fetchCms(path: string, init?: RequestInit, timeoutMs = 2500): Promise<Response | null> {
  if (!CMS_URL) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${CMS_URL}${path}`, {
      ...init,
      cache: 'no-store',
      signal: controller.signal,
    });
    return response;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function passThrough(upstream: Response): Response {
  const headers = new Headers();
  const contentType = upstream.headers.get('content-type');
  if (contentType) headers.set('content-type', contentType);
  headers.set('cache-control', 'no-store, max-age=0');
  return new Response(upstream.body, { status: upstream.status, headers });
}

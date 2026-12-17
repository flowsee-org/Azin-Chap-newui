export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

// Media URLs saved while the site was served under /azinchapui keep that prefix in the database.
const LEGACY_BASE_PATH = '/azinchapui';

export function withBasePath(src?: string | null): string {
  if (!src) return '';
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:')
  ) {
    return src;
  }
  let path = src.startsWith('/') ? src : `/${src}`;
  if (BASE_PATH !== LEGACY_BASE_PATH && (path === LEGACY_BASE_PATH || path.startsWith(`${LEGACY_BASE_PATH}/`))) {
    path = path.slice(LEGACY_BASE_PATH.length) || '/';
  }
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) return path;
  return `${BASE_PATH}${path}`;
}

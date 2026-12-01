export const BASE_PATH = '/azinchapui';

export function withBasePath(src?: string | null): string {
  if (!src) return '';
  if (
    src.startsWith('http://') ||
    src.startsWith('https://') ||
    src.startsWith('data:') ||
    src.startsWith('blob:') ||
    src.startsWith(BASE_PATH)
  ) {
    return src;
  }
  return src.startsWith('/') ? `${BASE_PATH}${src}` : `${BASE_PATH}/${src}`;
}

/**
 * Shared inquiry-form limits — single source of truth for the client form
 * (ContactInquiryForm) and the server route (api/public/inquiries).
 *
 * The agreed rule is "up to 5 files, max 5 MB each", so the combined cap is
 * 5 × 5 MB = 25 MB. (A 50 MB total was previously displayed, but it could
 * never be reached under the per-file and count caps.)
 */
export const INQUIRY_MAX_FILES = 5;
export const INQUIRY_MAX_FILE_BYTES = 5 * 1024 * 1024;
export const INQUIRY_MAX_TOTAL_BYTES = INQUIRY_MAX_FILES * INQUIRY_MAX_FILE_BYTES;

export const INQUIRY_ALLOWED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
] as const;

export const INQUIRY_ALLOWED_FILE_EXTENSIONS = '.pdf,.jpg,.jpeg,.png,.webp,.avif';

export const INQUIRY_SUBJECT_CODES = new Set(['order', 'sales', 'management', 'feedback']);

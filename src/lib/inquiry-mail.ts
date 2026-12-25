import nodemailer from 'nodemailer';

/**
 * Email notification for public inquiries.
 *
 * Destination and SMTP transport are read from real project environment
 * configuration — nothing is hardcoded or invented:
 *   INQUIRY_DESTINATION_EMAIL  company inbox that receives inquiries
 *   SMTP_HOST                  e.g. mail.azinchap.ir
 *   SMTP_PORT                  default 587 (465 uses implicit TLS)
 *   SMTP_USER / SMTP_PASS      mailbox credentials
 *   SMTP_FROM                  optional sender (defaults to SMTP_USER)
 *
 * When the destination/transport is not configured the inquiry is still
 * really stored (database/CMS) — that record is what the success response
 * confirms — but no email is claimed to have been sent: the caller only
 * gets 'not-configured' and logs it.
 */
export interface InquiryMailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface InquiryMailInput {
  trackingCode: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  subject: string;
  product: string;
  message: string;
  source: string;
  locale: string;
  attachments: InquiryMailAttachment[];
}

export type InquiryMailStatus = 'sent' | 'not-configured' | 'failed';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getInquiryDestination(): string | null {
  const destination = (process.env.INQUIRY_DESTINATION_EMAIL || '').trim().toLowerCase();
  return destination && EMAIL_PATTERN.test(destination) ? destination : null;
}

export async function sendInquiryNotification(input: InquiryMailInput): Promise<InquiryMailStatus> {
  const destination = getInquiryDestination();
  const host = (process.env.SMTP_HOST || '').trim();
  if (!destination || !host) {
    console.warn('[public/inquiries] email notification not configured (INQUIRY_DESTINATION_EMAIL/SMTP_HOST missing); inquiry kept in database/CMS only.');
    return 'not-configured';
  }

  const port = Number.parseInt(process.env.SMTP_PORT || '587', 10) || 587;
  const user = (process.env.SMTP_USER || '').trim();
  const pass = process.env.SMTP_PASS || '';
  const from = (process.env.SMTP_FROM || user || destination).trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      ...(user ? { auth: { user, pass } } : {}),
    });

    const fullName = [input.firstName, input.lastName].filter(Boolean).join(' ');
    const lines = [
      `کد پیگیری: ${input.trackingCode}`,
      `نام: ${fullName}`,
      `تلفن: ${input.phone}`,
      `ایمیل کاربر: ${input.email || '—'}`,
      `موضوع: ${input.subject}`,
      ...(input.product ? [`محصول مرتبط: ${input.product}`] : []),
      `منبع فرم: ${input.source} (${input.locale})`,
      '',
      input.message || '—',
    ];

    await transporter.sendMail({
      from,
      to: destination,
      ...(input.email && EMAIL_PATTERN.test(input.email) ? { replyTo: input.email } : {}),
      subject: `درخواست جدید (${input.subject}) — ${fullName} — ${input.trackingCode}`,
      text: lines.join('\n'),
      attachments: input.attachments.map((file) => ({
        filename: file.filename,
        content: file.content,
        contentType: file.contentType,
      })),
    });
    return 'sent';
  } catch (error) {
    console.error('[public/inquiries] email notification failed:', error instanceof Error ? error.message : error);
    return 'failed';
  }
}

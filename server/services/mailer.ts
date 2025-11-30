import nodemailer from 'nodemailer';

export interface MailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port) {
    // If SMTP is not configured, use a stub transporter that logs to console.
    transporter = nodemailer.createTransport({
      jsonTransport: true
    } as any);
    return transporter;
  }

  const secure = port === 465; // common convention

  transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: user && pass ? { user, pass } : undefined
  } as any);

  return transporter;
}

export async function sendMail(opts: MailOptions) {
  const t = getTransporter();

  const from = process.env.EMAIL_FROM || process.env.SMTP_USER || `no-reply@${process.env.DOMAIN || 'localhost'}`;

  const info = await t.sendMail({
    from,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    html: opts.html
  } as any);

  // If using jsonTransport, log the message
  if ((info as any)?.message) {
    console.log('Mail sent (raw):', info.message);
  } else {
    console.log('Mail sent info:', info);
  }

  return info;
}

export default { sendMail };

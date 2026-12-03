import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const HOTEL_OFFICIAL_EMAIL =
  process.env.ENQUIRY_NOTIFY_EMAIL?.trim() || 'emperiograndlucknow@gmail.com';
const IP_HASH_SALT =
  process.env.ENQUIRY_IP_SALT?.trim() || crypto.randomBytes(16).toString('hex');

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Room & Suite Stay',
  'Weddings & Banquet Hall',
  'Engagement & Social Parties',
  'Corporate Events',
  'Dining & Rooftop Lounge',
  'The Garnet Buffet',
  'Humming Hour Rooftop Café',
  'Emperio Makeup Studio',
  'General Enquiry',
]);

const ALLOWED_DETAIL_KEYS: Array<{ key: string; label: string; maxLen: number }> = [
  { key: 'roomCategory', label: 'Room Category', maxLen: 80 },
  { key: 'checkInDate', label: 'Check-In Date', maxLen: 24 },
  { key: 'checkOutDate', label: 'Check-Out Date', maxLen: 24 },
  { key: 'adults', label: 'Adults', maxLen: 12 },
  { key: 'children', label: 'Children', maxLen: 12 },
  { key: 'eventType', label: 'Event Type', maxLen: 80 },
  { key: 'eventDate', label: 'Event Date', maxLen: 24 },
  { key: 'guestCount', label: 'Expected Guests', maxLen: 40 },
  { key: 'foodPreference', label: 'Food Preference', maxLen: 80 },
  { key: 'decorationRequirements', label: 'Decoration Requirements', maxLen: 240 },
  { key: 'diningVenue', label: 'Dining Venue / Purpose', maxLen: 80 },
  { key: 'reservationDate', label: 'Preferred Date', maxLen: 24 },
  { key: 'partySize', label: 'Party Size', maxLen: 24 },
  { key: 'seatingPreference', label: 'Seating Preference', maxLen: 60 },
];

// Ensure SQLite data directory exists & initialize schema
const dataDir = path.resolve(__dirname, 'data');
fs.mkdirSync(dataDir, { recursive: true });
const dbPath = path.resolve(dataDir, 'emperio.db');
const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    enquiry_type TEXT NOT NULL,
    message TEXT NOT NULL,
    details_json TEXT,
    source_page TEXT,
    email_delivery_status TEXT NOT NULL,
    email_provider_note TEXT,
    ip_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries (created_at);
  CREATE INDEX IF NOT EXISTS idx_enquiries_email ON enquiries (email);
`);

// Safe migration if database was initialized before details_json column existed
const tableColumns = db.prepare(`PRAGMA table_info(enquiries)`).all() as Array<{ name: string }>;
if (!tableColumns.some((col) => col.name === 'details_json')) {
  db.exec(`ALTER TABLE enquiries ADD COLUMN details_json TEXT`);
}

const insertEnquiryStmt = db.prepare(`
  INSERT INTO enquiries (
    reference_code,
    name,
    email,
    phone,
    enquiry_type,
    message,
    details_json,
    source_page,
    email_delivery_status,
    email_provider_note,
    ip_hash,
    created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const updateDeliveryStmt = db.prepare(`
  UPDATE enquiries
  SET email_delivery_status = ?, email_provider_note = ?
  WHERE reference_code = ?
`);

const findRecentDuplicateStmt = db.prepare(`
  SELECT reference_code, created_at
  FROM enquiries
  WHERE email = ? AND enquiry_type = ? AND message = ? AND COALESCE(details_json, '') = ?
  ORDER BY id DESC
  LIMIT 1
`);

// In-memory sliding-window rate limiter (max 6 enquiries / 10 min per IP hash)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ipHash: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const recent = (rateBuckets.get(ipHash) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    rateBuckets.set(ipHash, recent);
    return { limited: true, retryAfterSec };
  }
  recent.push(now);
  rateBuckets.set(ipHash, recent);
  return { limited: false, retryAfterSec: 0 };
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return String(forwarded[0]).trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function hashIp(ip: string): string {
  return crypto.createHmac('sha256', IP_HASH_SALT).update(ip).digest('hex').slice(0, 24);
}

function stripHeaderBreaks(val: string): string {
  return val.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim(),
  );
}

function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

async function sendEnquiryNotification(payload: {
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
  details: Record<string, string>;
  sourcePage: string;
  createdAt: string;
}): Promise<{
  emailSent: boolean;
  emailConfigured: boolean;
  deliveryStatus: 'sent' | 'failed' | 'unconfigured';
  providerNote: string;
}> {
  const safeSubject = stripHeaderBreaks(
    `[Emperio Grand Enquiry ${payload.referenceCode}] ${payload.enquiryType} — ${payload.name}`,
  );
  const safeReplyTo = stripHeaderBreaks(payload.email);

  const detailLines: Array<{ label: string; value: string }> = [];
  for (const spec of ALLOWED_DETAIL_KEYS) {
    const val = payload.details[spec.key];
    if (val) {
      detailLines.push({ label: spec.label, value: val });
    }
  }

  const textBody = [
    `New Guest Enquiry — Hotel Emperio Grand & Banquet Hall`,
    `Reference: ${payload.referenceCode}`,
    `Submitted At: ${payload.createdAt}`,
    `Source Page: ${payload.sourcePage}`,
    ``,
    `Guest Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    `Email: ${payload.email}`,
    `Enquiry Type: ${payload.enquiryType}`,
    ...(detailLines.length > 0
      ? [``, ...detailLines.map((d) => `${d.label}: ${d.value}`)]
      : []),
    ``,
    `Additional Message:`,
    payload.message,
  ].join('\n');

  const detailRowsHtml = detailLines
    .map(
      (d) =>
        `<tr><td style="padding: 8px 0; color: #786B5D; width: 170px;">${escapeHtml(d.label)}</td><td style="padding: 8px 0;">${escapeHtml(d.value)}</td></tr>`,
    )
    .join('');

  const htmlBody = `
    <div style="font-family: Georgia, serif; max-width: 620px; color: #171714; padding: 24px; background: #F5F1EA; border: 1px solid #A58A61;">
      <p style="font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #786B5D; margin: 0 0 8px;">
        Hotel Emperio Grand &amp; Banquet Hall · Lucknow
      </p>
      <h2 style="margin: 0 0 16px; font-size: 24px; color: #171714;">
        New Enquiry · ${escapeHtml(payload.referenceCode)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-family: sans-serif; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #786B5D; width: 170px;">Guest Name</td><td style="padding: 8px 0;"><strong>${escapeHtml(payload.name)}</strong></td></tr>
        <tr><td style="padding: 8px 0; color: #786B5D;">Phone</td><td style="padding: 8px 0;">${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding: 8px 0; color: #786B5D;">Email</td><td style="padding: 8px 0;">${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding: 8px 0; color: #786B5D;">Enquiry Type</td><td style="padding: 8px 0;">${escapeHtml(payload.enquiryType)}</td></tr>
        ${detailRowsHtml}
        <tr><td style="padding: 8px 0; color: #786B5D;">Submitted</td><td style="padding: 8px 0;">${escapeHtml(payload.createdAt)}</td></tr>
      </table>
      <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(23,23,20,0.15); font-family: sans-serif; font-size: 14px; line-height: 1.6;">
        <p style="color: #786B5D; margin: 0 0 6px; font-size: 12px; text-transform: uppercase;">Additional Message</p>
        <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    </div>
  `;

  if (isSmtpConfigured()) {
    try {
      const port = Number(process.env.SMTP_PORT) || 587;
      const secure = process.env.SMTP_SECURE === 'true' || port === 465;
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST!.trim(),
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER!.trim(),
          pass: process.env.SMTP_PASS!.trim(),
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
      });

      const fromAddress =
        process.env.SMTP_FROM?.trim() || process.env.SMTP_USER!.trim();
      const info = await transporter.sendMail({
        from: `"Emperio Grand Concierge" <${stripHeaderBreaks(fromAddress)}>`,
        to: HOTEL_OFFICIAL_EMAIL,
        replyTo: safeReplyTo,
        subject: safeSubject,
        text: textBody,
        html: htmlBody,
      });

      return {
        emailSent: true,
        emailConfigured: true,
        deliveryStatus: 'sent',
        providerNote: `smtp:${info.messageId || 'ok'}`,
      };
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'SMTP dispatch error';
      console.error('[enquiry-email] SMTP failure:', reason);
      return {
        emailSent: false,
        emailConfigured: true,
        deliveryStatus: 'failed',
        providerNote: `smtp-error:${reason.slice(0, 140)}`,
      };
    }
  }

  if (isResendConfigured()) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    try {
      const fromAddress =
        process.env.SMTP_FROM?.trim() || 'onboarding@resend.dev';
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [HOTEL_OFFICIAL_EMAIL],
          reply_to: safeReplyTo,
          subject: safeSubject,
          text: textBody,
          html: htmlBody,
        }),
        signal: controller.signal,
      });

      if (!resp.ok) {
        const errText = await resp.text().catch(() => '');
        return {
          emailSent: false,
          emailConfigured: true,
          deliveryStatus: 'failed',
          providerNote: `resend-http-${resp.status}:${errText.slice(0, 100)}`,
        };
      }

      const data = (await resp.json().catch(() => ({}))) as { id?: string };
      return {
        emailSent: true,
        emailConfigured: true,
        deliveryStatus: 'sent',
        providerNote: `resend:${data.id || 'ok'}`,
      };
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Resend network error';
      return {
        emailSent: false,
        emailConfigured: true,
        deliveryStatus: 'failed',
        providerNote: `resend-error:${reason.slice(0, 140)}`,
      };
    } finally {
      clearTimeout(timeout);
    }
  }

  return {
    emailSent: false,
    emailConfigured: false,
    deliveryStatus: 'unconfigured',
    providerNote: 'no-smtp-or-resend-env',
  };
}

function buildReferenceCode(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const rand = crypto.randomInt(1000, 9999);
  return `EG-${y}${m}${d}-${rand}`;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', true);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '24kb' }));

  // Lightweight health endpoint (exposes zero PII)
  app.get('/api/enquiries/health', (_req: Request, res: Response) => {
    const countRow = db.prepare('SELECT COUNT(*) as total FROM enquiries').get() as
      | { total: number }
      | undefined;
    res.json({
      ok: true,
      database: 'sqlite-ready',
      recordedCount: countRow?.total ?? 0,
      emailConfigured: isSmtpConfigured() || isResendConfigured(),
      notifyEmail: HOTEL_OFFICIAL_EMAIL,
    });
  });

  // Enquiry creation endpoint with server validation, spam traps, DB storage & email relay
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const ipHash = hashIp(getClientIp(req));
    const rateCheck = isRateLimited(ipHash);
    if (rateCheck.limited) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      return res.status(429).json({
        ok: false,
        error: 'Too many requests from this network. Please wait a few minutes or call our desk.',
      });
    }

    const body = (req.body ?? {}) as Record<string, unknown>;

    // Spam check 1: hidden honeypot field must stay blank
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Unable to verify enquiry submission.',
      });
    }

    // Spam check 2: enforce minimum human form-fill duration (1.2s)
    if (typeof body.formRenderedAt === 'number' && Number.isFinite(body.formRenderedAt)) {
      const elapsedMs = Date.now() - body.formRenderedAt;
      if (elapsedMs < 1200) {
        return res.status(400).json({
          ok: false,
          error: 'Please take a moment to review your details before submitting.',
        });
      }
    }

    const rawName = typeof body.name === 'string' ? stripHeaderBreaks(body.name) : '';
    const rawEmail = typeof body.email === 'string' ? stripHeaderBreaks(body.email).toLowerCase() : '';
    const rawPhone = typeof body.phone === 'string' ? stripHeaderBreaks(body.phone) : '';
    const rawType = typeof body.enquiryType === 'string' ? body.enquiryType.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const sourcePage =
      typeof body.sourcePage === 'string' ? stripHeaderBreaks(body.sourcePage).slice(0, 120) : '/';

    // Extract & sanitize optional structured fields for Room, Banquet Event, and Restaurant enquiries
    const sanitizedDetails: Record<string, string> = {};
    if (body.details && typeof body.details === 'object' && !Array.isArray(body.details)) {
      const detailInput = body.details as Record<string, unknown>;
      for (const spec of ALLOWED_DETAIL_KEYS) {
        const rawVal = detailInput[spec.key];
        if (typeof rawVal === 'string') {
          const cleanVal = stripHeaderBreaks(rawVal).slice(0, spec.maxLen);
          if (cleanVal.length > 0) {
            sanitizedDetails[spec.key] = cleanVal;
          }
        }
      }
    }

    const fieldErrors: Record<string, string> = {};

    if (rawName.length < 2 || rawName.length > 100) {
      fieldErrors.name = 'Please provide your full name (2–100 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(rawEmail) || rawEmail.length > 160) {
      fieldErrors.email = 'Please provide a valid email address.';
    }

    const phoneDigits = rawPhone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15 || rawPhone.length > 24) {
      fieldErrors.phone = 'Please provide a valid phone number (10–15 digits).';
    }

    if (!ALLOWED_ENQUIRY_TYPES.has(rawType)) {
      fieldErrors.enquiryType = 'Please choose a valid enquiry category.';
    }

    // Optional date sanity check for Room Stay enquiries
    if (sanitizedDetails.checkInDate && sanitizedDetails.checkOutDate) {
      const inTs = Date.parse(sanitizedDetails.checkInDate);
      const outTs = Date.parse(sanitizedDetails.checkOutDate);
      if (Number.isFinite(inTs) && Number.isFinite(outTs) && outTs <= inTs) {
        fieldErrors.checkOutDate = 'Check-out date must be after the check-in date.';
      }
    }

    // Message minimum length: 10 chars normally, or optional if rich structured Banquet/Room details provided (allow 3+ chars if details present, else 10+)
    const hasRichDetails = Object.keys(sanitizedDetails).length >= 2;
    const minMsgLen = hasRichDetails ? 0 : 10;
    const effectiveMessage =
      rawMessage.length > 0
        ? rawMessage
        : hasRichDetails
          ? 'Structured reservation / event enquiry submitted.'
          : '';

    if (effectiveMessage.length < minMsgLen || effectiveMessage.length > 2000) {
      fieldErrors.message = 'Please enter a message between 10 and 2000 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
    }

    const detailsJson = Object.keys(sanitizedDetails).length > 0 ? JSON.stringify(sanitizedDetails) : '';

    // Spam check 3: prevent exact duplicate burst within 2 minutes
    const existingDup = findRecentDuplicateStmt.get(
      rawEmail,
      rawType,
      effectiveMessage,
      detailsJson,
    ) as { reference_code: string; created_at: string } | undefined;
    if (existingDup) {
      const ageMs = Date.now() - Date.parse(existingDup.created_at);
      if (Number.isFinite(ageMs) && ageMs >= 0 && ageMs < 120_000) {
        return res.status(429).json({
          ok: false,
          error: `Your enquiry (${existingDup.reference_code}) was just recorded. Please wait before submitting again.`,
        });
      }
    }

    const referenceCode = buildReferenceCode();
    const createdAt = new Date().toISOString();

    try {
      insertEnquiryStmt.run(
        referenceCode,
        rawName,
        rawEmail,
        rawPhone,
        rawType,
        effectiveMessage,
        detailsJson || null,
        sourcePage,
        'pending_email',
        'recorded',
        ipHash,
        createdAt,
      );
    } catch (dbErr) {
      console.error('[enquiry-db] Insert error:', dbErr);
      return res.status(500).json({
        ok: false,
        error: 'Our reservation log is temporarily unavailable. Please call +91 85744 00640.',
      });
    }

    const emailOutcome = await sendEnquiryNotification({
      referenceCode,
      name: rawName,
      email: rawEmail,
      phone: rawPhone,
      enquiryType: rawType,
      message: effectiveMessage,
      details: sanitizedDetails,
      sourcePage,
      createdAt,
    });

    try {
      updateDeliveryStmt.run(
        emailOutcome.deliveryStatus,
        emailOutcome.providerNote,
        referenceCode,
      );
    } catch (updateErr) {
      console.error('[enquiry-db] Update delivery status warning:', updateErr);
    }

    return res.status(201).json({
      ok: true,
      referenceCode,
      storedInDatabase: true,
      emailSent: emailOutcome.emailSent,
      emailConfigured: emailOutcome.emailConfigured,
      deliveryStatus: emailOutcome.deliveryStatus,
      hotelEmail: HOTEL_OFFICIAL_EMAIL,
    });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.endsWith('.mp4')) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      }),
    );

    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Hotel Emperio Grand server running on http://0.0.0.0:${PORT} (${IS_PRODUCTION ? 'production' : 'development'})`,
    );
  });
}

createServer().catch((err) => {
  console.error('Failed to start Emperio Grand server:', err);
  process.exit(1);
});

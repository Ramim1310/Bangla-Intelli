import { NextResponse } from 'next/server';

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Contact form stub — validates and logs submissions.
 * TODO: Wire real email delivery via Resend or Nodemailer
 * (e.g. send to bangla.intelligence@outlook.com with the form fields).
 */
export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON body' },
      { status: 400 },
    );
  }

  const name = isNonEmptyString(body.name) ? body.name.trim() : '';
  const email = isNonEmptyString(body.email) ? body.email.trim() : '';
  const message = isNonEmptyString(body.message) ? body.message.trim() : '';

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: 'Missing required fields' },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid email' },
      { status: 400 },
    );
  }

  console.log('[contact] submission', {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  // TODO: Wire real email delivery via Resend or Nodemailer

  return NextResponse.json({ ok: true });
}

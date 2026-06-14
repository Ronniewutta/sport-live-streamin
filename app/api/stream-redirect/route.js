import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { CONFIG } from '@/lib/config';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const u = searchParams.get('u');
  const expires = parseInt(searchParams.get('expires') || '0');
  const sig = searchParams.get('sig');

  if (!u || !sig || !expires) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  const expectedSig = crypto
    .createHmac('sha256', CONFIG.streamSecret)
    .update(`${u}:${expires}`)
    .digest('hex');

  if (sig !== expectedSig || Date.now() > expires) {
    return NextResponse.json({ error: 'Invalid or expired signature' }, { status: 403 });
  }

  const originalUrl = Buffer.from(u, 'base64url').toString('utf-8');
  if (!originalUrl) {
    return NextResponse.json({ error: 'Invalid URL' }, { status: 400 });
  }

  return NextResponse.redirect(originalUrl);
}

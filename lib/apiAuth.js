import { getServerSession } from 'next-auth/next';
import prisma from './db';

export function integer(value) {
  if (typeof value !== 'number' && !(typeof value === 'string' && /^-?\d+$/.test(value))) return NaN;
  const number = Number(value);
  return Number.isSafeInteger(number) && Math.abs(number) <= 2147483647 ? number : NaN;
}

export function validEmail(value) {
  if (typeof value !== 'string' || value.length > 254 || /[\s\x00-\x1f\x7f]/u.test(value)) return false;
  const parts = value.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || /^[.]|[.]$|[.]{2}|[<>(),;:"\\]/u.test(local)) return false;
  const labels = domain.split('.');
  return labels.length >= 2 && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try {
    const url = new URL(origin);
    return typeof origin === 'string' && ['https:', 'http:'].includes(url.protocol)
      && origin === url.origin && url.host === req.headers.host?.toLowerCase();
  } catch {
    return false;
  }
}

export async function requireAdmin(req, res) {
  try {
    const { authOptions } = await import('../pages/api/auth/[...nextauth]');
    const session = await getServerSession(req, res, authOptions);
    const id = integer(session?.user?.id);
    if (id > 0) {
      const user = await prisma.user.findUnique({
        where: { id }, select: { id: true, email: true, isActive: true }
      });
      if (user?.isActive === true) return { session, user };
    }
  } catch (error) {
    console.error('Admin authentication failed:', error);
  }
  res.status(401).json({ message: 'Yetkisiz erişim' });
  return null;
}

// Per-instance, best-effort fixed windows. Other instances keep independent counters.
const windows = new Map();
let nextSweep = 0;
export function rateLimit(req, key, { limit, windowMs }) {
  const forwarded = req.headers?.['x-forwarded-for'];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0].trim()
    || req.socket?.remoteAddress || 'unknown';
  const bucket = key + ':' + ip;
  const now = Date.now();
  if (now >= nextSweep) {
    for (const [key, entry] of windows) {
      if (entry.end <= now) windows.delete(key);
    }
    nextSweep = now + 60000;
  }
  let entry = windows.get(bucket);
  if (!entry || entry.end <= now) {
    entry = { end: now + windowMs, count: 0 };
    windows.set(bucket, entry);
  }
  if (entry.count >= limit) return false;
  entry.count++;
  return true;
}

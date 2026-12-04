// Takes one file attached to a quote request (plans, permits, drawings) and stores it in Netlify Blobs.
// The quote builder posts the file here as it is picked; only the returned link travels with the request.
import { getStore } from '@netlify/blobs';
import { randomUUID } from 'node:crypto';

const MAX_BYTES = 4.3 * 1024 * 1024;
const OK_EXT = new Set(['pdf', 'png', 'jpg', 'jpeg', 'webp', 'heic', 'doc', 'docx', 'xls', 'xlsx', 'dwg', 'dxf']);

const seen = new Map();
function tooMany(ip) {
  const now = Date.now();
  const hits = (seen.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  hits.push(now);
  seen.set(ip, hits);
  if (seen.size > 2000) seen.clear();
  return hits.length > 20;
}
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export default async (request, context) => {
  if (request.method !== 'POST') return json(405, { ok: false, error: 'POST only.' });
  const origin = request.headers.get('origin') || '';
  const host = new URL(request.url).host;
  if (!origin || new URL(origin).host !== host) return json(403, { ok: false, error: 'Not allowed.' });
  if (tooMany(context?.ip || request.headers.get('x-nf-client-connection-ip') || 'unknown')) return json(429, { ok: false, error: 'Too many uploads. Try again in a few minutes.' });

  let name = '';
  try { name = decodeURIComponent(request.headers.get('x-file-name') || ''); } catch {}
  name = name.replace(/[^\w.\- ()]+/g, '_').replace(/^\.+/, '').slice(-90) || 'file';
  const ext = (name.split('.').pop() || '').toLowerCase();
  if (!OK_EXT.has(ext)) return json(415, { ok: false, error: 'That file type is not accepted.' });

  const buf = await request.arrayBuffer();
  if (!buf.byteLength) return json(400, { ok: false, error: 'The file was empty.' });
  if (buf.byteLength > MAX_BYTES) return json(413, { ok: false, error: 'Over 4 MB. Email this one instead.' });

  const id = randomUUID();
  try {
    await getStore('quote-files').set(id, buf, { metadata: { name, ext, size: buf.byteLength, at: new Date().toISOString() } });
  } catch {
    return json(502, { ok: false, error: 'Could not save the file. Try again.' });
  }
  return json(200, { ok: true, name, size: buf.byteLength, url: `/api/quote-file/${id}/${encodeURIComponent(name)}` });
};

export const config = { path: '/api/quote-upload' };

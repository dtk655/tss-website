// Serves a file that was attached to a quote request. Links are long random ids, so only someone
// holding the link from the request (the TSS team) can open the file. Files always download; they never render as a page.
import { getStore } from '@netlify/blobs';

const TYPES = { pdf: 'application/pdf', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', heic: 'image/heic' };

export default async (request) => {
  if (request.method !== 'GET') return new Response('GET only.', { status: 405 });
  const m = new URL(request.url).pathname.match(/^\/api\/quote-file\/([0-9a-f-]{36})(?:\/|$)/);
  if (!m) return new Response('Not found.', { status: 404 });
  const got = await getStore('quote-files').getWithMetadata(m[1], { type: 'arrayBuffer' }).catch(() => null);
  if (!got || !got.data) return new Response('Not found.', { status: 404 });
  const name = String(got.metadata?.name || 'file').replace(/["\\\r\n]/g, '_');
  const ext = String(got.metadata?.ext || '');
  return new Response(got.data, { status: 200, headers: {
    'Content-Type': TYPES[ext] || 'application/octet-stream',
    'Content-Disposition': `attachment; filename="${name}"`,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex'
  } });
};

export const config = { path: '/api/quote-file/*' };

const MAX_BYTES = 2 * 1024 * 1024;
const ALLOWED_ORIGINS = ['https://plntgroup.github.io'];
const LOCAL_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const KEY_PATTERN = /^[0-9a-f-]{36}\.(jpg|png|gif|webp)$/;

const TYPES = {
  jpg: 'image/jpeg',
  png: 'image/png',
  gif: 'image/gif',
  webp: 'image/webp',
};

function isAllowedOrigin(origin) {
  return !!origin && (ALLOWED_ORIGINS.includes(origin) || LOCAL_ORIGIN.test(origin));
}

function corsHeaders(origin) {
  if (!isAllowedOrigin(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...corsHeaders(origin) },
  });
}

// File type from magic bytes, not from the client-supplied Content-Type.
function detectExtension(bytes) {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
    && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a) return 'png';
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return 'gif';
  if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46
    && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'webp';
  return null;
}

async function handleUpload(request, env) {
  const origin = request.headers.get('Origin');
  if (!isAllowedOrigin(origin)) {
    return json({ error: 'origin' }, 403, origin);
  }

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const { success } = await env.UPLOAD_LIMIT.limit({ key: ip });
  if (!success) {
    return json({ error: 'limit' }, 429, origin);
  }

  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > MAX_BYTES) {
    return json({ error: 'size' }, 413, origin);
  }

  const buffer = await request.arrayBuffer();
  if (buffer.byteLength === 0) {
    return json({ error: 'type' }, 415, origin);
  }
  if (buffer.byteLength > MAX_BYTES) {
    return json({ error: 'size' }, 413, origin);
  }

  const ext = detectExtension(new Uint8Array(buffer, 0, Math.min(12, buffer.byteLength)));
  if (!ext) {
    return json({ error: 'type' }, 415, origin);
  }

  const key = crypto.randomUUID() + '.' + ext;
  await env.BUCKET.put(key, buffer, {
    httpMetadata: { contentType: TYPES[ext] },
  });

  const url = new URL(request.url).origin + '/i/' + key;
  return json({ url }, 201, origin);
}

async function handleImage(key, env, method) {
  if (!KEY_PATTERN.test(key)) {
    return new Response('Not found', { status: 404 });
  }
  const object = await env.BUCKET.get(key);
  if (!object) {
    return new Response('Not found', { status: 404 });
  }
  const headers = new Headers();
  headers.set('Content-Type', TYPES[key.split('.').pop()]);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Access-Control-Allow-Origin', '*');
  headers.set('ETag', object.httpEtag);
  return new Response(method === 'HEAD' ? null : object.body, { headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');

    if (url.pathname === '/upload') {
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders(origin) });
      }
      if (request.method === 'POST') {
        return handleUpload(request, env);
      }
      return json({ error: 'method' }, 405, origin);
    }

    if (url.pathname.startsWith('/i/') && (request.method === 'GET' || request.method === 'HEAD')) {
      return handleImage(url.pathname.slice(3), env, request.method);
    }

    return new Response('Not found', { status: 404 });
  },
};

import { Buffer } from 'buffer';

const BASE = 'http://martha.jh.shawinigan.info/queries';


function toBase64(s) {
  if (typeof btoa === 'function') return btoa(s);
  return Buffer.from(s, 'utf8').toString('base64');
}

export const APP_AUTH = toBase64('samer:gKa5AyuqHR&zuQ');

async function postQuery(name, body, authBase64 = APP_AUTH) {
  const res = await fetch(`${BASE}/${name}/execute`, {
    method: 'POST',
    headers: {
      auth: authBase64,
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const json = await res.json().catch(() => ({}));
  if (!json.success) {
    const msg = json.error || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return json;
}

export const martha = { postQuery, toBase64 };

const message = document.querySelector('#unlock-status');
const fragment = new URLSearchParams(location.hash.slice(1));
const secret = fragment.get('k');
const base = new URL('./', location.href);
const href = path => '#k=' + secret + '&r=' + encodeURIComponent(path);

async function openDemo() {
  if (!/^[A-Za-z0-9_-]{43}$/.test(secret ?? '')) return;
  try {
    const key = await crypto.subtle.importKey('raw',
      Uint8Array.from(atob(secret.replaceAll('-', '+').replaceAll('_', '/') + '='), c => c.charCodeAt(0)),
      'AES-GCM', false, ['decrypt']);
    const response = await fetch(new URL('payload.bin', base));
    if (!response.ok) throw new Error();
    const raw = new Uint8Array(await response.arrayBuffer());
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.subarray(0, 12) }, key, raw.subarray(12));
    const stream = new Blob([plaintext]).stream().pipeThrough(new DecompressionStream('gzip'));
    const app = await new Response(stream).json();
    const path = fragment.get('r') || '/';
    globalThis.restaurantBrand = app.brand;
    globalThis.restaurantRoute = { path, href };
    const sheet = document.createElement('style');
    sheet.textContent = app.css;
    document.head.append(sheet);
    document.title = app.title;
    document.body.innerHTML = app.html;
    document.querySelector('.brand').href = href('/');
    const scriptUrl = URL.createObjectURL(new Blob([app.script], { type: 'text/javascript' }));
    try { await import(scriptUrl); }
    finally { URL.revokeObjectURL(scriptUrl); }
  } catch {
    document.title = 'Enlace inválido';
    document.body.replaceChildren(message);
  }
}

await openDemo();

export const $ = (id) => document.getElementById(id);
export const normalize = (value) =>
  String(value || '')
    .trim()
    .toLocaleLowerCase('pt-BR')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
export const label = (value) =>
  String(value || '')
    .toLocaleLowerCase('pt-BR')
    .replace(/\btitanio\b/g, 'titânio')
    .replace(/\bgold\b/g, 'Gold')
    .replace(/^./u, (char) => char.toUpperCase())
    .replace(/\b(pvd|cz|astm|316l)\b/gi, (s) => s.toUpperCase());
export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
export function button(text, className, listener) {
  const node = el('button', className, text);
  node.type = 'button';
  node.addEventListener('click', listener);
  return node;
}
const paths = {
  search: '<circle cx="10.5" cy="10.5" r="6.7"/><path d="m16 16 5 5"/>',
  bag: '<path d="M4.5 7.5h15l1 13h-17zM8.2 8V6a3.8 3.8 0 0 1 7.6 0v2"/>',
  chevron: '<path d="m5 9 7 7 7-7"/>',
  'arrow-down-right': '<path d="m5 5 13 13M18 6v12H6"/>',
  filter:
    '<path d="M3 7h7m5 0h6M3 17h3m5 0h10"/><circle cx="12.5" cy="7" r="2.5"/><circle cx="8.5" cy="17" r="2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  settings: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
};
export function icon(name) {
  const template = document.createElement('template');
  template.innerHTML =
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' +
    paths[name] +
    '</svg>';
  return template.content.firstChild;
}
export async function api(action, params = {}, body, signal) {
  const options = { signal };
  if (body !== undefined)
    Object.assign(options, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  const r = await fetch('/api/catalog?' + new URLSearchParams({ action, ...params }), options);
  let data;
  try {
    data = await r.json();
  } catch {
    throw new Error('A API do catálogo está indisponível. Tente novamente.');
  }
  if (!r.ok) {
    const error = new Error(data.error || 'Falha ao consultar o catálogo.');
    error.status = r.status;
    throw error;
  }
  return data;
}
export const proxyImage = (url) => '/api/catalog?' + new URLSearchParams({ action: 'image', url });
export function picture(url, alt, loading = 'lazy') {
  const img = el('img');
  img.alt = alt;
  img.loading = loading;
  img.decoding = 'async';
  img.onerror = () => {
    if (!img.dataset.retried) {
      img.dataset.retried = 'true';
      img.src = proxyImage(url);
    } else {
      img.onerror = null;
      img.replaceWith(el('span', 'photo-error', 'Foto indisponível'));
    }
  };
  img.src = url;
  return img;
}
export function showDialog(id) {
  const dialog = $(id);
  if (!dialog.open) dialog.showModal();
}

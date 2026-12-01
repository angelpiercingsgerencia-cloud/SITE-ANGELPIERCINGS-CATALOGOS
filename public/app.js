import { $, api, el, button, icon, label, normalize, picture, showDialog } from './ui.js';
import { initSelection, isSelected, toggleProduct } from './selection.js';
import { initAdmin } from './admin.js';

document
  .querySelectorAll('[data-icon]')
  .forEach((node) => node.replaceWith(icon(node.dataset.icon)));
document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && event.clientX < dialog.getBoundingClientRect().left)
      dialog.close();
  });
});
const batch = 24;
let categories = [],
  products = [],
  path = '/lancamentos',
  word = '',
  limit = batch;
let controller,
  status = '',
  failed = false,
  busy = true,
  ready = false,
  initialization;
const stop = new Set(['dos', 'das', 'para', 'por', 'com', 'uma', 'astm']);
const tokens = (name) => [
  ...new Set(
    normalize(name)
      .split(/\s+/)
      .filter((s) => /^[a-z]{3,}$/.test(s) && !stop.has(s)),
  ),
];
const groups = () => {
  const map = new Map();
  for (const item of categories) {
    if (!map.has(item.pageKey))
      map.set(item.pageKey, { key: item.pageKey, title: item.pageTitle, items: [] });
    map.get(item.pageKey).items.push(item);
  }
  return [...map.values()];
};
const active = () => categories.find((item) => item.path === path);
const root = (group) => group.items.find((i) => i.isPageRoot) || group.items[0];
const browse = () => {
  $('admin').hidden = true;
  $('store').hidden = false;
};
function goToCatalog() {
  browse();
  $('acervo').scrollIntoView({ block: 'start' });
}
function selectCategory(item) {
  $('filters').close();
  goToCatalog();
  if (path === item.path && !word && !$('search').value) return;
  path = item.path;
  word = '';
  $('search').value = '';
  loadProducts();
}
function renderCategories() {
  const node = $('categories');
  node.replaceChildren();
  const all = groups();
  for (const group of all) {
    const details = el('details');
    details.open = group.key === active()?.pageKey;
    details.append(el('summary', '', label(group.title)));
    for (const item of group.items) {
      const link = button(
        item.isPageRoot ? 'Ver categoria completa' : label(item.title),
        'cat-option',
        () => selectCategory(item),
      );
      link.setAttribute('aria-current', String(item.path === path));
      details.append(link);
    }
    node.append(details);
  }
  if (!all.length)
    node.append(el('p', 'note', busy ? 'Carregando categorias…' : 'Nenhuma categoria disponível.'));
  const tabs = $('tabs');
  tabs.replaceChildren();
  // The short navigation highlights jewelry collections. The drawer keeps the full admin-defined order.
  const featured = [
    '/lancamentos',
    '/titanio-polido',
    '/titanio-pvd-gold',
    '/ouro',
    '/prata-925',
    '/aco-316l',
  ]
    .map((p) => all.find((g) => g.items.some((i) => i.path === p)))
    .filter(Boolean);
  const currentGroup = all.find((g) => g.key === active()?.pageKey);
  if (currentGroup && !featured.includes(currentGroup)) featured.push(currentGroup);
  for (const group of new Set(featured)) {
    const tab = button(label(group.title), '', () => selectCategory(root(group)));
    tab.setAttribute('aria-current', String(group.key === active()?.pageKey));
    tabs.append(tab);
  }
  const allButton = button('Todas as categorias', 'all-cats', () => showDialog('filters'));
  allButton.prepend(icon('grid'));
  tabs.append(allButton);
}
function renderWords() {
  const counts = new Map();
  for (const p of products)
    for (const term of tokens(p.name)) counts.set(term, (counts.get(term) || 0) + 1);
  const ranked = [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
    .slice(0, 100);
  $('wordChips').replaceChildren(
    ...ranked.map(([term, count]) => {
      const chip = button(term + ' · ' + count, 'word', () => {
        word = word === term ? '' : term;
        limit = batch;
        renderWords();
        renderProducts();
        $('filters').close();
        goToCatalog();
      });
      chip.setAttribute('aria-pressed', String(word === term));
      return chip;
    }),
  );
  if (!ranked.length)
    $('wordChips').append(
      el('p', 'note', busy ? 'Carregando palavras…' : 'Nenhuma palavra disponível.'),
    );
  $('clearWord').hidden = !word;
  $('filterDot').hidden = !word;
}
function card(product) {
  const article = el('article', 'product');
  const btn = button('', 'product-button', () => toggleProduct(product));
  btn.dataset.product = product.code + '|' + product.url;
  btn.setAttribute('aria-pressed', String(isSelected(product)));
  btn.setAttribute('aria-label', 'Selecionar ' + product.name);
  const frame = el('span', 'product-photo'),
    mark = el('span', 'add-mark');
  mark.append(icon(isSelected(product) ? 'check' : 'plus'));
  frame.append(picture(product.image, ''), mark);
  const name = product.name.toLowerCase().startsWith(product.model.toLowerCase() + ' ')
    ? product.name.slice(product.model.length).trim()
    : product.name;
  btn.append(frame, el('span', 'product-code', product.code), el('span', 'product-name', name));
  article.append(btn);
  return article;
}
function updateMarks() {
  const selected = new Set(products.filter(isSelected).map((p) => p.code + '|' + p.url));
  document.querySelectorAll('.product-button').forEach((node) => {
    const flag = selected.has(node.dataset.product);
    if (node.getAttribute('aria-pressed') !== String(flag)) {
      node.setAttribute('aria-pressed', String(flag));
      node.querySelector('.add-mark').replaceChildren(icon(flag ? 'check' : 'plus'));
    }
  });
}
function renderProducts() {
  $('collectionTitle').textContent = label(active()?.title || (ready ? 'Catálogo' : 'Lançamentos'));
  const q = normalize($('search').value);
  const filtered = products.filter(
    (p) =>
      (!q || normalize(p.code + ' ' + p.model + ' ' + p.name).includes(q)) &&
      (!word || tokens(p.name).includes(word)),
  );
  $('resultCount').textContent =
    !busy || filtered.length ? filtered.length + (filtered.length === 1 ? ' peça' : ' peças') : '';
  $('status').textContent = status;
  $('retry').hidden = !failed;
  const grid = $('grid');
  if (filtered.length) {
    grid.replaceChildren(...filtered.slice(0, limit).map(card));
  } else if (busy) {
    grid.replaceChildren(...Array.from({ length: 4 }, () => el('div', 'skeleton')));
  } else {
    const empty = el('div', 'empty');
    empty.append(el('h3', '', failed ? 'Catálogo indisponível' : 'Nenhuma peça encontrada'));
    if (q || word)
      empty.append(
        button('Limpar a busca e os filtros', 'text-action', () => {
          word = '';
          $('search').value = '';
          renderWords();
          renderProducts();
        }),
      );
    else if (!failed) empty.append(el('p', 'note', 'Escolha outra categoria para continuar.'));
    grid.replaceChildren(empty);
  }
  $('more').hidden = filtered.length <= limit;
}
async function loadProducts() {
  controller?.abort();
  const request = new AbortController();
  controller = request;
  limit = batch;
  products = [];
  failed = false;
  busy = Boolean(active());
  status = busy ? 'Consultando a loja…' : '';
  renderCategories();
  renderWords();
  renderProducts();
  if (!busy) return;
  const seen = new Set();
  try {
    let total = 1;
    for (let page = 1; page <= total; page++) {
      const data = await api('page', { path, page }, undefined, request.signal);
      if (request.signal.aborted) return;
      for (const p of data.products) {
        const key = p.url || p.code + '|' + p.image;
        if (!seen.has(key)) {
          seen.add(key);
          products.push(p);
        }
      }
      total = Math.max(total, data.totalPages);
      busy = page < total;
      status = busy ? 'Carregando página ' + (page + 1) + ' de ' + total + '…' : '';
      renderWords();
      renderProducts();
    }
  } catch (error) {
    if (request.signal.aborted) return;
    busy = false;
    failed = true;
    status = (products.length ? 'Exibindo a parte carregada. ' : '') + error.message;
    renderWords();
    renderProducts();
  }
}
async function start() {
  if (initialization) return initialization;
  busy = true;
  failed = false;
  status = 'Carregando categorias…';
  renderProducts();
  initialization = (async () => {
    try {
      categories = await api('categories');
      ready = true;
      if (!active()) path = categories[0]?.path || '';
      await loadProducts();
    } catch (error) {
      ready = false;
      busy = false;
      failed = true;
      status = error.message;
      renderProducts();
    }
  })().finally(() => {
    initialization = null;
  });
  return initialization;
}
$('retry').onclick = () => (ready ? loadProducts() : start());
$('search').oninput = () => {
  limit = batch;
  renderProducts();
};
$('more').onclick = () => {
  limit += batch;
  renderProducts();
};
$('clearWord').onclick = () => {
  word = '';
  limit = batch;
  renderWords();
  renderProducts();
};
$('openFilters').onclick = () => showDialog('filters');
$('navCategories').onclick = () => {
  browse();
  showDialog('filters');
};
$('navSearch').onclick = () => {
  goToCatalog();
  $('search').focus({ preventScroll: true });
};
document.querySelector('.mast nav a').onclick = browse;
initSelection(updateMarks);
initAdmin({
  onBack: browse,
  onSave: (settings) => {
    categories = settings.filter((s) => s.active !== false);
    if (!active()) path = categories[0]?.path || '';
    ready = true;
    loadProducts();
  },
});
start();
setInterval(
  () => {
    if (!document.hidden && !$('store').hidden && !document.querySelector('dialog[open]') && !busy)
      start();
  },
  15 * 60 * 1000,
);

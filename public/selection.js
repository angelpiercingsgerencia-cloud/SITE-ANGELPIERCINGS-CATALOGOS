import { $, api, el, button, picture, showDialog } from './ui.js';
const storageKey = 'angel-catalogo-selecao-v1';
const productKey = (p) => p.url || p.code + '|' + p.image;
let rows = [],
  notifyChange,
  working = false,
  toastTimer;
const galleries = new Map();
export const isSelected = (p) => rows.some((row) => productKey(row.product) === productKey(p));
function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(rows));
  } catch {
    /* The current selection remains usable when browser storage is full. */
  }
}
function update() {
  persist();
  $('navCount').textContent = rows.length;
  $('selectionTotal').textContent =
    rows.length + (rows.length === 1 ? ' peça selecionada' : ' peças selecionadas');
  $('openSelection').setAttribute(
    'aria-label',
    'Minha seleção, ' + $('selectionTotal').textContent,
  );
  $('downloadImage').disabled = !rows.length || working;
  $('clearSelection').disabled = !rows.length || working;
  $('applyPrice').disabled = !rows.length || working;
  $('priceTools').hidden = !rows.length;
  notifyChange();
}
function message(text) {
  const node = $('toast');
  node.textContent = text;
  node.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    node.hidden = true;
  }, 1900);
}
export function toggleProduct(product) {
  if (isSelected(product)) {
    rows = rows.filter((row) => productKey(row.product) !== productKey(product));
    message('Peça removida da seleção.');
  } else {
    rows.push({ id: crypto.randomUUID(), product, image: product.image, price: '', legend: '' });
    message('Peça adicionada à sua seleção.');
  }
  $('imageStatus').textContent = '';
  update();
}
function field(text, property, row, placeholder) {
  const label = el('label', '', text),
    input = el('input');
  input.type = 'text';
  input.value = row[property];
  input.placeholder = placeholder;
  input.maxLength = property === 'price' ? 36 : 160;
  if (property === 'price') input.inputMode = 'decimal';
  input.oninput = () => {
    row[property] = input.value;
    persist();
  };
  label.append(input);
  return label;
}
const photoKey = (value) => value.replace(/\/\d+x\d+\//, '/');
function renderGallery(row, area, mainImage) {
  const key = productKey(row.product);
  const fill = (photos) => {
    if (!area.isConnected) return;
    const unique = Array.from(
      new Map(
        [row.image, ...(row.product.images || []), ...photos]
          .filter(Boolean)
          .map((src) => [photoKey(src), src]),
      ).values(),
    ).slice(0, 2);
    area.replaceChildren();
    if (unique.length < 2) return;
    unique.forEach((src, i) => {
      const b = button('', '', () => {
        row.image = src;
        mainImage.replaceChildren(picture(src, 'Foto selecionada', 'eager'));
        fill(photos);
        persist();
      });
      b.setAttribute('aria-label', 'Usar foto ' + (i + 1) + ' de ' + row.product.name);
      b.setAttribute('aria-pressed', String(photoKey(src) === photoKey(row.image)));
      b.append(picture(src, ''));
      area.append(b);
    });
  };
  fill([]);
  if ((row.product.images?.length || 0) >= 2 || !row.product.url) return;
  if (!galleries.has(key)) {
    galleries.set(
      key,
      api('photos', { path: new URL(row.product.url).pathname }).catch(() => {
        galleries.delete(key);
        return [];
      }),
    );
  }
  galleries.get(key).then(fill);
}
function renderRows() {
  const area = $('entries');
  area.replaceChildren();
  if (!rows.length) {
    const empty = el('div', 'empty');
    empty.append(
      el('h3', '', 'Sua seleção está vazia'),
      el('p', 'note', 'Use o botão + de cada peça para montar seu catálogo.'),
    );
    empty.append(
      button('Explorar peças', 'text-action', () => {
        $('selection').close();
        $('admin').hidden = true;
        $('store').hidden = false;
        $('acervo').scrollIntoView();
      }),
    );
    area.append(empty);
  }
  for (const row of rows) {
    const item = el('article', 'selection-row'),
      head = el('div', 'entry-main'),
      imageWrap = el('span'),
      copy = el('div');
    copy.append(el('span', 'product-code', row.product.code), el('h3', '', row.product.name));
    imageWrap.append(picture(row.image, 'Foto selecionada', 'eager'));
    head.append(imageWrap, copy);
    const fields = el('div', 'entry-fields');
    fields.append(
      field('Valor', 'price', row, 'R$ 89,90'),
      field('Legenda', 'legend', row, 'Ex. preço de atacado'),
    );
    const actions = el('div', 'entry-actions');
    actions.append(
      button('Duplicar linha', 'text-action', () => {
        rows.splice(rows.indexOf(row) + 1, 0, { ...row, id: crypto.randomUUID(), legend: '' });
        update();
        renderRows();
      }),
      button('Remover', 'text-action', () => {
        rows = rows.filter((r) => r.id !== row.id);
        update();
        renderRows();
      }),
    );
    const choices = el('div', 'photo-options');
    item.append(head, fields, choices, actions);
    area.append(item);
    renderGallery(row, choices, imageWrap);
  }
}
export function initSelection(onChange) {
  notifyChange = onChange;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    rows = saved.filter(
      (r) =>
        r && r.id && r.product && typeof r.product.name === 'string' && typeof r.image === 'string',
    );
  } catch {
    rows = [];
  }
  $('openSelection').onclick = () => {
    $('imageStatus').textContent = '';
    renderRows();
    showDialog('selection');
  };
  $('clearSelection').onclick = () => {
    if (!confirm('Limpar todas as linhas da seleção?')) return;
    rows = [];
    update();
    renderRows();
    $('imageStatus').textContent = '';
  };
  $('applyPrice').onclick = () => {
    rows.forEach((r) => {
      r.price = $('defaultPrice').value.trim();
    });
    update();
    renderRows();
  };
  $('downloadImage').onclick = async () => {
    if (working || !rows.length) return;
    working = true;
    update();
    try {
      $('imageStatus').textContent = 'Preparando catálogo…';
      const { exportCatalogImage } = await import('./catalog-image.js');
      const missing = await exportCatalogImage(
        rows.map((r) => ({ ...r })),
        (progress) => {
          $('imageStatus').textContent = progress;
        },
      );
      $('imageStatus').textContent = missing
        ? 'Imagem gerada. Peças com foto indisponível: ' + missing + '.'
        : 'Imagem do catálogo gerada.';
    } catch (err) {
      $('imageStatus').textContent = err.message || 'Não foi possível gerar a imagem.';
    } finally {
      working = false;
      update();
    }
  };
  update();
}

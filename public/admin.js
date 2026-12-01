import { $, api, button, el, normalize } from './ui.js';

const state = { categorySettings: [], draggedCategoryId: '' };
const els = { categoryKanbanBoard: $('board') };
const cleanCategoryLabel = (value) =>
  String(value || '')
    .trim()
    .replace(/\s+/g, ' ');
const slugifyCategoryKey = (value) =>
  normalize(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'categoria';
const categorySettingSort = (a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt-BR');
function normalizeCategoryOrders() {
  state.categorySettings.sort(categorySettingSort).forEach((s, i) => {
    s.order = (i + 1) * 10;
  });
}
function normalizeEditablePath(value) {
  const path = String(value || '')
    .trim()
    .replace(/^https?:\/\/www\.catalogoap\.com\.br(?=\/)/i, '')
    .split(/[?#]/)[0];
  return path.startsWith('/') ? path : '/' + path;
}
function markCategoryConfigDirty() {
  $('adminStatus').textContent = 'Alterações pendentes. Salve para atualizar o catálogo.';
}

function categoryPages() {
  const map = Object.create(null);
  const pages = [];

  state.categorySettings
    .slice()
    .sort(categorySettingSort)
    .forEach(function (setting) {
      const title = cleanCategoryLabel(setting.pageTitle || 'OUTRAS CATEGORIAS');
      const key = setting.pageKey || slugifyCategoryKey(title);
      setting.pageTitle = title;
      setting.pageKey = key;
      setting.title = cleanCategoryLabel(setting.title);
      setting.isPageRoot =
        setting.isPageRoot === true || normalize(setting.title) === normalize(title);

      if (!map[key]) {
        map[key] = { key: key, title: title, items: [] };
        pages.push(map[key]);
      }

      map[key].items.push(setting);
    });

  return pages;
}

function renderCategoryKanban() {
  if (!els.categoryKanbanBoard) {
    return;
  }

  normalizeCategoryOrders();
  els.categoryKanbanBoard.innerHTML = '';

  const pages = categoryPages();
  pages.forEach(function (page) {
    els.categoryKanbanBoard.appendChild(createKanbanColumn(page, pages));
  });
}

function createKanbanColumn(page, pages) {
  const column = document.createElement('section');
  column.className = 'kanban-column';
  column.dataset.pageKey = page.key;

  column.addEventListener('dragover', function (event) {
    event.preventDefault();
    column.classList.add('drop-target');
  });
  column.addEventListener('dragleave', function () {
    column.classList.remove('drop-target');
  });
  column.addEventListener('drop', function (event) {
    event.preventDefault();
    column.classList.remove('drop-target');
    const id = event.dataTransfer.getData('text/plain') || state.draggedCategoryId;
    moveSettingToPage(id, page.title, page.key);
  });

  const header = document.createElement('div');
  header.className = 'kanban-column-title';
  const titleLabel = document.createElement('label');
  const titleText = document.createElement('span');
  const titleInput = document.createElement('input');
  titleText.textContent = 'Página';
  titleInput.type = 'text';
  titleInput.value = page.title;
  titleInput.addEventListener('change', function () {
    renameCategoryPage(page.key, titleInput.value);
    renderCategoryKanban();
  });
  titleLabel.appendChild(titleText);
  titleLabel.appendChild(titleInput);
  header.appendChild(titleLabel);

  const meta = document.createElement('div');
  meta.className = 'kanban-column-meta';
  meta.innerHTML =
    '<span>' + page.items.length + ' categorias</span><span>Arraste para mover</span>';
  header.appendChild(meta);
  column.appendChild(header);

  const addButton = document.createElement('button');
  addButton.className = 'kanban-column-add';
  addButton.type = 'button';
  addButton.textContent = '+ categoria';
  addButton.addEventListener('click', function () {
    addCategorySetting(page.title, page.key);
  });
  column.appendChild(addButton);

  const cards = document.createElement('div');
  cards.className = 'kanban-column-cards';
  page.items.forEach(function (setting) {
    cards.appendChild(createKanbanCard(setting, pages));
  });
  column.appendChild(cards);

  return column;
}

function createKanbanCard(setting, pages) {
  const card = document.createElement('article');
  card.className = setting.active ? 'kanban-card' : 'kanban-card inactive';
  card.draggable = true;
  card.dataset.categoryId = setting.id;
  card.addEventListener('dragstart', function (event) {
    state.draggedCategoryId = setting.id;
    card.classList.add('dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', setting.id);
  });
  card.addEventListener('dragend', function () {
    state.draggedCategoryId = '';
    card.classList.remove('dragging');
  });

  const top = document.createElement('div');
  top.className = 'kanban-card-top';
  const activeLabel = document.createElement('label');
  activeLabel.className = 'kanban-active';
  const activeInput = document.createElement('input');
  activeInput.type = 'checkbox';
  activeInput.checked = setting.active !== false;
  activeInput.addEventListener('change', function () {
    setting.active = activeInput.checked;
    card.className = setting.active ? 'kanban-card' : 'kanban-card inactive';
    markCategoryConfigDirty();
  });
  activeLabel.appendChild(activeInput);
  activeLabel.appendChild(document.createTextNode('Ativo'));
  top.appendChild(activeLabel);

  const actions = document.createElement('div');
  actions.className = 'kanban-card-actions';
  actions.appendChild(createCategoryMoveButton('↑', 'Subir', setting, -1));
  actions.appendChild(createCategoryMoveButton('↓', 'Descer', setting, 1));
  actions.appendChild(createCategoryRemoveButton(setting));
  top.appendChild(actions);
  card.appendChild(top);

  card.appendChild(
    createCategoryEditorField('Subcategoria', setting.title, function (value) {
      setting.title = cleanCategoryLabel(value);
      markCategoryConfigDirty();
    }),
  );
  card.appendChild(
    createCategoryEditorField('Link', setting.path, function (value) {
      setting.path = normalizeEditablePath(value);
      setting.isPageRoot =
        cleanCategoryLabel(setting.title) === cleanCategoryLabel(setting.pageTitle);
      markCategoryConfigDirty();
    }),
  );

  const groupLabel = document.createElement('label');
  groupLabel.textContent = 'Mover para página';
  const select = document.createElement('select');
  for (const group of pages) {
    const option = new Option(group.title, group.key);
    option.selected = group.key === setting.pageKey;
    select.add(option);
  }
  select.onchange = () =>
    moveSettingToPage(setting.id, select.selectedOptions[0].textContent, select.value);
  groupLabel.append(select);
  card.append(groupLabel);
  return card;
}

function createCategoryEditorField(labelText, value, onInput) {
  const label = document.createElement('label');
  const span = document.createElement('span');
  const input = document.createElement('input');

  span.textContent = labelText;
  input.type = 'text';
  input.autocomplete = 'off';
  input.value = value || '';
  input.addEventListener('input', function () {
    onInput(input.value);
  });

  label.appendChild(span);
  label.appendChild(input);
  return label;
}

function createCategoryMoveButton(text, title, setting, direction) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.title = title;
  button.setAttribute('aria-label', title);
  button.addEventListener('click', function () {
    moveCategorySetting(setting.id, direction);
  });
  return button;
}

function createCategoryRemoveButton(setting) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = '×';
  button.title = setting.custom ? 'Remover' : 'Ocultar';
  button.setAttribute('aria-label', setting.custom ? 'Remover' : 'Ocultar');
  button.addEventListener('click', function () {
    if (setting.custom) {
      state.categorySettings = state.categorySettings.filter(function (item) {
        return item.id !== setting.id;
      });
    } else {
      setting.active = false;
    }
    markCategoryConfigDirty();
    renderCategoryKanban();
  });
  return button;
}

function moveCategorySetting(id, direction) {
  normalizeCategoryOrders();
  const current = state.categorySettings.find((item) => item.id === id);
  if (!current) return;
  const peers = state.categorySettings.filter((item) => item.pageKey === current.pageKey);
  const other = peers[peers.indexOf(current) + direction];
  if (!other) return;
  [current.order, other.order] = [other.order, current.order];
  normalizeCategoryOrders();
  markCategoryConfigDirty();
  renderCategoryKanban();
}

function moveSettingToPage(id, pageTitle, pageKey) {
  const setting = state.categorySettings.find(function (item) {
    return item.id === id;
  });

  if (!setting) {
    return;
  }

  setting.pageTitle = cleanCategoryLabel(pageTitle || 'OUTRAS CATEGORIAS');
  setting.pageKey = pageKey || slugifyCategoryKey(setting.pageTitle);
  setting.isPageRoot = normalize(setting.title) === normalize(setting.pageTitle);
  setting.order = state.categorySettings.length * 10 + 10;
  markCategoryConfigDirty();
  renderCategoryKanban();
}

function renameCategoryPage(pageKey, title) {
  const cleanTitle = cleanCategoryLabel(title || 'NOVA PÁGINA');
  const cleanKey = slugifyCategoryKey(cleanTitle);
  state.categorySettings.forEach(function (setting) {
    if (setting.pageKey === pageKey) {
      const previousPageTitle = cleanCategoryLabel(setting.pageTitle);
      const wasPageRoot =
        setting.isPageRoot === true || normalize(setting.title) === normalize(previousPageTitle);
      setting.pageTitle = cleanTitle;
      setting.pageKey = cleanKey;
      if (wasPageRoot) {
        setting.title = cleanTitle;
      }
      setting.isPageRoot = wasPageRoot;
    }
  });
  markCategoryConfigDirty();
}

function addCategoryPage() {
  const name = cleanCategoryLabel(window.prompt('Nome da página', 'NOVA PÁGINA') || '');

  if (!name) {
    return;
  }

  addCategorySetting(name, slugifyCategoryKey(name));
}

function addCategorySetting(pageTitle, pageKey) {
  const cleanPage = cleanCategoryLabel(pageTitle || 'NOVA PÁGINA');
  const index = state.categorySettings.length + 1;
  state.categorySettings.push({
    id: 'custom-' + Date.now() + '-' + index,
    sourceTitle: '',
    sourcePath: '',
    title: 'NOVA CATEGORIA',
    path: '/nova-categoria-' + index,
    pageTitle: cleanPage,
    pageKey: pageKey || slugifyCategoryKey(cleanPage),
    active: true,
    order: index * 10,
    custom: true,
    isPageRoot: false,
  });
  markCategoryConfigDirty();
  renderCategoryKanban();
}

export function initAdmin({ onBack, onSave }) {
  let version = '',
    pending = false;
  function display(config) {
    const signedIn = Boolean(config);
    $('loginForm').hidden = signedIn;
    $('adminTools').hidden = !signedIn;
    $('board').hidden = !signedIn;
    state.categorySettings = config?.settings || [];
    version = config?.version || '';
    if (signedIn) renderCategoryKanban();
    else $('board').replaceChildren();
  }
  async function run(task) {
    if (pending) return;
    pending = true;
    $('adminStatus').classList.remove('error');
    $('adminTools').inert = true;
    $('loginForm').inert = true;
    $('board').inert = true;
    $('back').disabled = true;
    try {
      await task();
    } catch (error) {
      if (error.status === 401) display(null);
      $('adminStatus').textContent = error.message;
      $('adminStatus').classList.add('error');
    } finally {
      pending = false;
      $('adminTools').inert = false;
      $('loginForm').inert = false;
      $('board').inert = false;
      $('back').disabled = false;
    }
  }
  $('openAdmin').onclick = () =>
    run(async () => {
      $('store').hidden = true;
      $('admin').hidden = false;
      window.scrollTo(0, 0);
      display(null);
      $('adminStatus').textContent = 'Verificando acesso…';
      try {
        display(await api('admin'));
      } catch (error) {
        if (error.status !== 401) throw error;
      }
      $('adminStatus').textContent = '';
    });
  $('back').onclick = onBack;
  $('loginForm').onsubmit = (event) => {
    event.preventDefault();
    run(async () => {
      const form = $('loginForm');
      const data = Object.fromEntries(new FormData(form));
      $('adminStatus').textContent = 'Entrando…';
      display(await api('login', {}, data));
      form.elements.password.value = '';
      $('adminStatus').textContent = '';
    });
  };
  $('newPage').onclick = addCategoryPage;
  $('newCategory').onclick = () => {
    const page = categoryPages()[0] || { title: 'NOVA PÁGINA', key: 'nova-pagina' };
    addCategorySetting(page.title, page.key);
  };
  async function change(reset) {
    normalizeCategoryOrders();
    $('adminStatus').textContent = reset ? 'Restaurando…' : 'Salvando…';
    const result = await api(
      reset ? 'reset' : 'save',
      {},
      reset ? { version } : { version, settings: state.categorySettings },
    );
    display(result);
    onSave(result.settings);
    $('adminStatus').textContent = reset ? 'Categorias padrão restauradas.' : 'Alterações salvas.';
  }
  $('save').onclick = () => run(() => change(false));
  $('reset').onclick = () => {
    if (confirm('Restaurar a organização original das categorias?')) run(() => change(true));
  };
  $('logout').onclick = () =>
    run(async () => {
      await api('logout', {}, {});
      display(null);
      $('adminStatus').textContent = 'Sessão encerrada.';
    });
}

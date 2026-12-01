import {
  AP_SOURCE_ROOT,
  AP_FALLBACK_CATEGORIES,
  parseCategories,
  parseProducts,
  parseTotalPages,
  detailPhotos,
  safeImage,
} from './catalog.js';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const cache = new Map();
const pending = new Map();
async function cached(key, loader) {
  const hit = cache.get(key);
  if (hit?.until > Date.now()) return hit.value;
  if (pending.has(key)) return pending.get(key);
  const request = loader()
    .then((value) => {
      cache.delete(key);
      if (cache.size >= 120) cache.delete(cache.keys().next().value);
      cache.set(key, { value, until: Date.now() + 900000 });
      return value;
    })
    .finally(() => pending.delete(key));
  pending.set(key, request);
  return request;
}

async function readRemote(url, accept, limit) {
  const response = await fetch(url, {
    headers: {
      Accept: accept,
      'User-Agent': 'Angelpiercings-Catalogo/2.0',
      Referer: AP_SOURCE_ROOT + '/',
    },
    signal: AbortSignal.timeout(11000),
    redirect: 'error',
  });
  if (!response.ok)
    throw new HttpError(
      response.status === 404 ? 404 : 502,
      response.status === 404
        ? 'Esta página saiu do catálogo de origem.'
        : 'A loja de origem está temporariamente indisponível.',
    );
  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.length;
    if (length > limit)
      throw new HttpError(502, 'O arquivo de origem excedeu o tamanho permitido.');
    chunks.push(chunk);
  }
  return {
    bytes: Buffer.concat(chunks),
    mime: (response.headers.get('content-type') || '').split(';')[0],
  };
}

async function html(path) {
  const { bytes, mime } = await readRemote(AP_SOURCE_ROOT + path, 'text/html', 8000000);
  if (!mime.includes('html')) throw new HttpError(502, 'A loja enviou uma resposta inesperada.');
  return bytes.toString('utf8');
}

export async function sourceCategories() {
  try {
    return await cached('categories', async () => {
      const rows = parseCategories(await html('/'));
      return rows.length ? rows : AP_FALLBACK_CATEGORIES;
    });
  } catch {
    return AP_FALLBACK_CATEGORIES;
  }
}

export function catalogPage(path, page) {
  const fullPath = path + (page === 1 ? '' : '?pagina=' + page);
  return cached('list:' + fullPath, async () => {
    const source = await html(fullPath);
    const products = parseProducts(source);
    if (
      !products.length &&
      !/nenhum produto|n[aã]o (?:h[aá]|foram encontrados) produtos|categoria vazia|listagem-vazia/i.test(
        source,
      ) &&
      !source.includes('ordenar-listagem')
    ) {
      throw new HttpError(502, 'A loja não retornou uma listagem reconhecível. Tente atualizar.');
    }
    return {
      products,
      page,
      totalPages: parseTotalPages(source),
      refreshedAt: new Date().toISOString(),
    };
  });
}

export function photos(path) {
  return cached('photos:' + path, async () => detailPhotos(await html(path)));
}

export async function imageFile(value) {
  const url = safeImage(value);
  if (!url || !/\/2987\/2987501\/produto\//.test(new URL(url).pathname))
    throw new HttpError(400, 'Foto fora do catálogo.');
  const file = await readRemote(url, 'image/jpeg,image/png,image/webp', 4000000);
  if (file.mime === 'image/jpg') file.mime = 'image/jpeg';
  if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.mime))
    throw new HttpError(415, 'Formato de foto incompatível.');
  return file;
}

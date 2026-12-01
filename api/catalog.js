import { validPath, visibleCategories } from '../lib/catalog.js';
import { catalogPage, photos, imageFile, HttpError } from '../lib/upstream.js';
import { configuration, login, logout, requireAdmin, writeSettings } from '../lib/admin.js';

export default async function handler(req, res) {
  const params = new URL(req.url, 'http://localhost').searchParams;
  const action = params.get('action') || 'categories';
  res.setHeader('Cache-Control', 'private, no-store');
  function json(data, status = 200) {
    res.statusCode = status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(data));
  }
  try {
    if (req.method === 'GET') {
      if (action === 'categories') return json(visibleCategories((await configuration()).settings));
      if (action === 'admin') {
        await requireAdmin(req, res);
        return json(await configuration());
      }
      if (action === 'image') {
        const file = await imageFile(params.get('url'));
        res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
        res.setHeader('Content-Type', file.mime);
        return res.end(file.bytes);
      }
      if (action === 'page' || action === 'photos') {
        const path = params.get('path');
        if (!validPath(path)) throw new HttpError(400, 'Caminho de catálogo inválido.');
        const page = Number(params.get('page') || 1);
        if (!Number.isSafeInteger(page) || page < 1 || page > 5000)
          throw new HttpError(400, 'Página inválida.');
        const result = action === 'page' ? await catalogPage(path, page) : await photos(path);
        res.setHeader(
          'Cache-Control',
          'public, max-age=60, s-maxage=900, stale-while-revalidate=60',
        );
        return json(result);
      }
    } else if (req.method === 'POST') {
      if (!/^application\/json\b/i.test(req.headers['content-type'] || ''))
        throw new HttpError(415, 'Envie dados em JSON.');
      const origin = req.headers.origin;
      if (origin && new URL(origin).host !== req.headers.host)
        throw new HttpError(403, 'Origem inválida.');
      let data = req.body;
      if (data === undefined) {
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 1000000) throw new HttpError(413, 'Dados muito grandes.');
          chunks.push(chunk);
        }
        data = Buffer.concat(chunks).toString('utf8');
      }
      if (typeof data === 'string') {
        try {
          data = JSON.parse(data);
        } catch {
          throw new HttpError(400, 'JSON inválido.');
        }
      }
      if (!data || typeof data !== 'object') throw new HttpError(400, 'Dados inválidos.');
      if (action === 'login') return json(await login(req, res, data));
      if (action === 'logout') return json(await logout(req, res));
      if (action === 'save' || action === 'reset') {
        await requireAdmin(req, res);
        return json(await writeSettings(data, action === 'reset'));
      }
    } else {
      res.setHeader('Allow', 'GET, POST');
      throw new HttpError(405, 'Método indisponível.');
    }
    throw new HttpError(404, 'Operação desconhecida.');
  } catch (error) {
    json(
      {
        error:
          error instanceof HttpError
            ? error.message
            : 'Não foi possível consultar a origem agora. Tente novamente.',
      },
      error instanceof HttpError ? error.status : 502,
    );
  }
}

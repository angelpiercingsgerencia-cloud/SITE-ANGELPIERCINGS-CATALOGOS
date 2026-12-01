import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { buildSettings, sanitizeSettings, validPath } from './catalog.js';
import { HttpError, sourceCategories } from './upstream.js';

const PREFIX = 'angel:catalogo:v1:';
const SETTINGS = PREFIX + 'categorias';
const cookieName = 'angel_session';
const ttl = 21600;
function connection() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (Boolean(url) !== Boolean(token))
    throw new HttpError(503, 'Configuração de armazenamento incompleta.');
  return url && token ? { url, token } : null;
}
async function redis(...command) {
  const db = connection();
  if (!db)
    throw new HttpError(503, 'Conecte o Upstash Redis ao projeto para usar a administração.');
  try {
    const r = await fetch(db.url, {
      method: 'POST',
      redirect: 'error',
      headers: { Authorization: 'Bearer ' + db.token, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
      signal: AbortSignal.timeout(6000),
    });
    const data = await r.json();
    if (!r.ok || data.error) throw new Error();
    return data.result;
  } catch {
    throw new HttpError(503, 'Não foi possível acessar as configurações salvas. Tente novamente.');
  }
}

export async function configuration() {
  const [source, saved] = await Promise.all([
    sourceCategories(),
    connection() ? redis('GET', SETTINGS) : null,
  ]);
  const config = saved ? JSON.parse(saved) : { version: '', settings: [] };
  return { version: config.version, settings: buildSettings(source, config.settings) };
}
const digest = (value) =>
  createHash('sha256')
    .update(String(value || ''))
    .digest();
function sessionKey(req) {
  const token = (req.headers.cookie || '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(cookieName + '='))
    ?.split('=')[1];
  return token && /^[a-f0-9]{64}$/.test(token)
    ? PREFIX + 'session:' + digest(token).toString('hex')
    : '';
}
function cookie(res, value, seconds) {
  res.setHeader(
    'Set-Cookie',
    cookieName +
      '=' +
      value +
      '; Max-Age=' +
      seconds +
      '; HttpOnly; SameSite=Strict; Path=/api' +
      (process.env.VERCEL || process.env.NODE_ENV === 'production' ? '; Secure' : ''),
  );
}
export async function login(req, res, data) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new HttpError(503, 'Configure ADMIN_PASSWORD para ativar o painel.');
  const ip = String(req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || '').split(
    ',',
  )[0];
  const key = PREFIX + 'login:' + digest(ip).toString('hex');
  const attempts = await redis(
    'EVAL',
    "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],600) end; return n",
    1,
    key,
  );
  if (attempts > 20) throw new HttpError(429, 'Muitas tentativas. Tente novamente em dez minutos.');
  if (
    !timingSafeEqual(digest(password), digest(data.password)) ||
    data.username !== (process.env.ADMIN_USERNAME || 'admin')
  )
    throw new HttpError(401, 'Usuário ou senha incorretos.');
  const config = await configuration();
  const token = randomBytes(32).toString('hex');
  await redis('SET', PREFIX + 'session:' + digest(token).toString('hex'), '1', 'EX', ttl);
  cookie(res, token, ttl);
  return config;
}
export async function requireAdmin(req, res) {
  const key = sessionKey(req);
  if (!key || !(await redis('EXPIRE', key, ttl)))
    throw new HttpError(401, 'Entre para acessar o painel.');
  const token = req.headers.cookie.match(/(?:^|;\s*)angel_session=([a-f0-9]{64})(?:;|$)/)?.[1];
  cookie(res, token, ttl);
}
export async function logout(req, res) {
  const key = sessionKey(req);
  if (key) await redis('DEL', key);
  cookie(res, '', 0);
  return { ok: true };
}
export async function writeSettings(data, reset) {
  if (typeof data.version !== 'string')
    throw new HttpError(400, 'Versão ausente. Reabra o painel.');
  if (
    !reset &&
    (!Array.isArray(data.settings) ||
      data.settings.length > 2000 ||
      data.settings.some(
        (item) => !item || !validPath(item.path) || !item.title?.trim() || !item.pageTitle?.trim(),
      ))
  )
    throw new HttpError(400, 'Confira os nomes e caminhos das categorias.');
  const source = await sourceCategories();
  const settings = reset ? [] : sanitizeSettings(data.settings);
  const version = randomUUID();
  const script =
    "local v=redis.call('GET',KEYS[1]); local prior=''; if v then prior=cjson.decode(v).version end; if prior~=ARGV[1] then return 0 end; redis.call('SET',KEYS[1],ARGV[2]); return 1";
  const saved = await redis(
    'EVAL',
    script,
    1,
    SETTINGS,
    data.version,
    JSON.stringify({ version, settings }),
  );
  if (!saved)
    throw new HttpError(
      409,
      'Outra pessoa salvou alterações. Reabra o painel para carregar a versão atual.',
    );
  return { version, settings: buildSettings(source, settings) };
}

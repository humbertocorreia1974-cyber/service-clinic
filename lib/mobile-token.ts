// jgnext:admin-data — acesso assinado do app nativo do dono (cabeçalho Authorization: Bearer). Vale 30 dias.
// Assinado com HMAC-SHA256 a partir do NEXTAUTH_SECRET do app: ninguém fora do servidor consegue fabricar um.
// Só strings entram no crypto (Buffer como chave quebra a checagem de tipos em algumas versões do @types/node na Vercel).
import crypto from 'crypto';

const key = (): string => {
  const s = process.env.NEXTAUTH_SECRET || process.env.AUTH_SECRET;
  if (!s) throw new Error('NEXTAUTH_SECRET ausente');
  return crypto.createHash('sha256').update('jgnext-mobile:' + s).digest('hex');
};
const b64url = (s: string) => Buffer.from(s, 'utf8').toString('base64url');
const sign = (payload: string) => crypto.createHmac('sha256', key()).update(payload).digest('base64url');

/** Comparação em tempo constante de duas strings (evita descobrir a assinatura por tempo de resposta). */
function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function signMobileToken(email: string, days = 30): string {
  const payload = b64url(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + days * 86400, v: 1 }));
  return payload + '.' + sign(payload);
}

/** Devolve o e-mail do dono se o acesso for válido e não tiver vencido; senão null. */
export function verifyMobileToken(token: string): string | null {
  try {
    const [payload, sig] = String(token || '').split('.');
    if (!payload || !sig || !sameText(sig, sign(payload))) return null;
    const d = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!d || typeof d.e !== 'string' || typeof d.x !== 'number' || d.x < Date.now() / 1000) return null;
    return d.e;
  } catch {
    return null;
  }
}

/** Só aceita voltar para o próprio app: Expo Go (exp://, exps://) ou o esquema do app instalado. Nunca http(s), javascript, data. */
export function safeAppRedirect(raw: string | null): string | null {
  if (!raw || raw.length > 300) return null;
  const m = raw.match(/^([a-z][a-z0-9+.-]{1,40}):\/\/[^\s<>"']+$/i);
  if (!m) return null;
  if (/^(https?|javascript|data|file|vbscript|ftp|blob|about)$/i.test(m[1])) return null;
  return raw;
}

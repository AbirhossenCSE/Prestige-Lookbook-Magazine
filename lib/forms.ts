import { config, type InquiryField, type SubscribeField } from './config';

export type FormKind = 'inquiry' | 'subscribe';
export type FormValues = Partial<Record<InquiryField | SubscribeField, string | boolean>>;

const TIMEOUT_MS = 20_000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export class FormRequestError extends Error {
  constructor(readonly status: number) {
    super(`Form request failed: HTTP ${status}`);
  }
}

export function isEmail(value: string): boolean {
  return EMAIL.test(value);
}

export function isConnected(kind: FormKind): boolean {
  const { provider, wix, endpoint } = config.forms;
  if (provider === 'wix') return Boolean(wix.clientId && wix[kind].formId);
  if (provider === 'endpoint') return Boolean(endpoint[kind]);
  return false;
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<Response> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new FormRequestError(res.status);
  return res;
}

/** Resolves only after the server confirms the entry; rejects otherwise. */
export async function sendForm(kind: FormKind, values: FormValues): Promise<void> {
  const { provider, wix, endpoint } = config.forms;

  if (provider === 'endpoint') {
    await post(endpoint[kind], values);
    return;
  }

  // Wix: get an anonymous visitor token, then create a Wix Forms submission.
  const submissions: Record<string, string | boolean> = {};
  const keys: Partial<Record<string, string>> = wix[kind].fields;
  for (const [name, value] of Object.entries(values)) {
    const key = keys[name];
    if (key && value !== '') submissions[key] = value;
  }
  const tokenRes = await post('https://www.wixapis.com/oauth2/token', {
    clientId: wix.clientId,
    grantType: 'anonymous',
  });
  const token = (await tokenRes.json()) as { access_token: string };
  await post(
    'https://www.wixapis.com/form-submission-service/v4/submissions',
    { submission: { formId: wix[kind].formId, submissions } },
    { Authorization: token.access_token },
  );
}

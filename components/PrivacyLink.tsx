import { config } from '@/lib/config';

/** Renders nothing until a policy address is set in lib/config.ts. */
export function PrivacyLink() {
  return config.privacyUrl ? <a href={config.privacyUrl}>Privacy Policy</a> : null;
}

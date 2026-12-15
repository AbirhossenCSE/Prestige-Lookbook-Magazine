/*
 * Everything the client still needs to supply lives in this file.
 * Nothing here is secret: it ships to the browser, so never put an API key or
 * client secret in it. Setup steps are in README.md.
 */

export type InquiryField =
  | 'fullName' | 'businessName' | 'email' | 'phone' | 'interest' | 'message' | 'consent';
export type SubscribeField = 'email';

interface WixForm<Field extends string> {
  formId: string;
  /** website field -> Wix form field key; '' leaves the field out */
  fields: Record<Field, string>;
}

export interface SiteConfig {
  forms: {
    /**
     * '' = not connected: forms tell the visitor plainly that nothing was sent.
     * 'wix' = Wix Forms. 'endpoint' = your own server or form service.
     */
    provider: '' | 'wix' | 'endpoint';
    wix: {
      /** Headless Settings > OAuth app > Client ID (public) */
      clientId: string;
      inquiry: WixForm<InquiryField>;
      subscribe: WixForm<SubscribeField>;
    };
    /**
     * Each URL receives a JSON POST and must answer 2xx once the entry is saved,
     * or 409 for an address that is already subscribed.
     */
    endpoint: { inquiry: string; subscribe: string };
  };
  /** Left blank, these stay hidden on the page. */
  contact: { email: string; phone: string };
  privacyUrl: string;
  social: { label: string; url: string }[];
}

export const config: SiteConfig = {
  forms: {
    provider: '',
    wix: {
      clientId: '',
      inquiry: {
        formId: '',
        fields: {
          fullName: 'full_name',
          businessName: 'business_name',
          email: 'email',
          phone: 'phone',
          interest: 'advertising_interest',
          message: 'message',
          consent: 'consent',
        },
      },
      subscribe: { formId: '', fields: { email: 'email' } },
    },
    endpoint: { inquiry: '', subscribe: '' },
  },
  contact: { email: '', phone: '' },
  privacyUrl: '',
  social: [],
};

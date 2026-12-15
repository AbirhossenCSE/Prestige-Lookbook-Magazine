/*
 * Everything the client still needs to supply lives in this file.
 * Nothing here is secret: this file is public, so never put an API key or
 * client secret in it. Setup steps are in README.md.
 */
window.PRESTIGE = {
  forms: {
    // '' = not connected. Forms then tell the visitor plainly that nothing was sent.
    // 'wix' = Wix Forms.   'endpoint' = your own server or form service.
    provider: '',

    wix: {
      clientId: '', // Headless Settings > OAuth app > Client ID (public)
      inquiry: {
        formId: '',
        // website field : Wix form field key
        fields: {
          fullName: 'full_name',
          businessName: 'business_name',
          email: 'email',
          phone: 'phone',
          interest: 'advertising_interest',
          message: 'message',
          consent: 'consent'
        }
      },
      subscribe: {
        formId: '',
        fields: { email: 'email' }
      }
    },

    // Each URL receives a JSON POST and must answer 2xx once the entry is saved.
    // Answer 409 for an address that is already subscribed.
    endpoint: { inquiry: '', subscribe: '' }
  },

  // Left blank, these stay hidden on the page.
  contact: { email: '', phone: '' },
  privacyUrl: '',
  social: [] // e.g. { label: 'Instagram', url: 'https://…' }
};

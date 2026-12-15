# Prestige Lookbook Magazine: website

A one-page site in Next.js (App Router) and TypeScript. `npm run build` produces plain static files in `out`: **that folder is what gets uploaded.**

## Run it

You need Node.js 20.11 or newer. Run `npm install` once, then:

| Command | What it does |
| --- | --- |
| `npm run dev` | Development site at http://localhost:3000, updates as you edit |
| `npm run build` | Type-checks and writes the finished site to `out` |
| `npm run preview` | Serves `out` at http://localhost:4173, exactly as it will be uploaded |
| `npm run typecheck` | Type-check only |

## Where things are

| Folder | Contents |
| --- | --- |
| `app` | Page, metadata, fonts, icon |
| `components/sections` | One file per section of the page |
| `components/flipbook` | The magazine reader |
| `components/forms` | Inquiry and subscription forms |
| `lib` | Settings (`config.ts`), edition data (`magazine.ts`), form sending (`forms.ts`) |
| `styles`, `public/assets` | CSS and images |
| `source` | Original page images |
| `html-version` | The earlier plain HTML version, kept as a backup. Not used by this site |

## What is still pending

All of it goes in [`lib/config.ts`](lib/config.ts). Blank items stay hidden on the page. Run `npm run build` after changing it.

| Item | Until it is supplied |
| --- | --- |
| Form connection (both forms) | Forms check the visitor's entries, then say plainly that nothing was sent |
| Contact email and phone | Not shown |
| Privacy Policy link | Not shown. Add an approved policy before collecting real details |
| Social links | Not shown |
| Canonical address | Commented out in `app/layout.tsx`. Turn it on at launch |

## Connect the forms

### Option A: Wix Forms

Entries arrive in the Wix dashboard, where notification emails and automations are set up.

1. On the Wix site, create two forms in Wix Forms: an advertising inquiry form and a subscription form.
2. Match these fields: full name, business name, email, phone, advertising interest, message, consent. The subscription form needs only email.
3. In **Headless Settings**, copy the OAuth app's **Client ID**. It is public and safe to use here. Never put a client secret in this project.
4. Fill in `lib/config.ts`: set `provider: 'wix'`, then add `clientId` and both `formId` values.
5. Check every name under `fields`. The right-hand values must match the **field keys** in your Wix forms. The ones supplied are placeholders, and real keys often end in extra characters. To leave a field out, set it to `''`.
6. If "advertising interest" is a dropdown in Wix, give it the same four choices as the website.
7. Run `npm run build`, upload `out`, then send a real test entry through each form and confirm it appears in the dashboard.

The request format follows Wix's documentation and was checked against a stub. It has **not** been run against a real Wix site.

### Option B: another service

Set `provider: 'endpoint'` and add the two URLs. Each receives a JSON `POST`:

```json
{ "fullName": "", "businessName": "", "email": "", "phone": "", "interest": "", "message": "", "consent": true }
```

The subscription URL receives `{ "email": "" }`. Reply with a 2xx status only after saving the entry, or 409 if the address is already subscribed. The service must accept requests from the website's domain (CORS). Keep any API keys on that server.

## Publish on Wix

Wix can host the built `out` folder as a **Wix Headless** site. The pages do not become editable in the Wix Editor's drag-and-drop view. Changes are made in this project, built, and uploaded again.

**New site**

1. Run `npm run build`, then go to https://www.wix.com/headless/drop and drop in the `out` folder.
2. Open the test address Wix gives you and check it, especially on a phone.
3. Log in to keep the site, then connect the domain from its dashboard.

**Replacing the existing FamilyJoy site**

Wix's route is **Headless Settings > Headless Migration > Start Migration**. The site needs a custom domain first, and only its owner or co-owner can start. Wix's guide: https://support.wix.com/en/article/wix-headless-moving-your-site-to-a-custom-frontend

Wix accepts up to 20 MB per upload. `out` is about 13 MB.

**Before launch**

- `prestigelookbook.com` showed a Porkbun parking page when this was built, so its DNS still needs to be pointed at the new site.
- The magazine's QR codes should open `https://prestigelookbook.com/`. Adding `#p12` opens the magazine at page 12.
- Leave the separate `allservicesin1` site alone.

## Change things

| To change | Edit |
| --- | --- |
| Words | The matching file in `components/sections` |
| Colors and type | The top of `styles/site.css` |
| Gallery samples | `SAMPLES` in `components/sections/Gallery.tsx`. `page` is the page that opens |
| Magazine pages | Replace `source/pages/01.jpg` to `36.jpg`, run `npm run images`, and update `PAGES` in `lib/magazine.ts` |

An edition needs an even number of pages. If the two-page spread moves from pages 6 and 7, change `CONTINUOUS_SPREAD` in `lib/magazine.ts` too.

## Images

Every picture comes from the supplied magazine. No stock photography was needed.

| File in `public` | Source |
| --- | --- |
| `assets/pages/*` | The 36 pages embedded in the client's flipbook. Pages 6 and 7 differ from the PDF proof, which shows a visible seam down the house; the flipbook version is clean |
| `assets/img/staircase-*` | Photograph on page 10. Replaceable |
| `assets/img/entrance-*` | Photograph on page 26. Replaceable |
| `assets/img/facade-*` | Cover photograph. Replaceable |
| `assets/img/logo-*` | Supplied logo, plus an ivory version for dark backgrounds |

Fonts are Libre Caslon Condensed, Crimson Pro and Montserrat, all under the SIL Open Font License and served from the site itself.

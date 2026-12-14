# Tavron Engineers website (Next.js)

```
npm install
npm run dev      # http://localhost:3000
npm run build    # the whole site as plain files in out/, for Firebase Hosting
```

## Where things live

| To change…                                   | Edit                                      |
| -------------------------------------------- | ----------------------------------------- |
| A page's content                             | `app/<page>/page.tsx` (home: `app/page.tsx`) |
| News and videos: add, edit or remove         | At `/admin` on the site, not in a file: see "The admin" below |
| A turnkey plant page (milk, paneer, cheese, …) | `app/<plant>/page.tsx`: its drawing stations, parts list, facts and photos. The layout and the drawing generator (equipment symbols, steam, ice water, CIP) are `components/Plant.tsx` |
| An industry page's text (dairy, pharma, …)   | `app/<industry>/page.tsx`; their shared layout is `components/Industry.tsx` |
| Menu entries, product & industry lists, equipment photos | `components/catalog.ts` (menu, home page and industry pages read it) |
| Rest of the menu, header, mobile menu        | `components/Header.tsx`                   |
| Footer (addresses, phones, social links)     | `components/Footer.tsx`                   |
| SEO tags, WhatsApp button, page frame        | `components/Site.tsx`                     |
| Product-page blocks (breadcrumb, specs, sections, enquiry box, brochure links) | `components/Doc.tsx` |
| Scripts (slider, lightbox, reveal, contact form) | `components/Behaviour.tsx`            |
| The details box before a document downloads  | `components/DownloadGate.tsx`             |
| Styles                                       | `public/assets/css/tavron-modern.css`     |

Each page is `<Site …seo props…>` around its content; product pages put a `<Doc>` inside it.
`components/Doc.tsx` lists its blocks at the top. Pages keep the old `.html` addresses: the build
writes `app/pumps/page.tsx` as `out/pumps.html`.

## The admin: news and videos

Tavron's staff write news and add videos at `/admin`, signed in with their Google account. A save goes
into the database, and the site's pages are built from it.

- **Who can sign in**: `sales@tavron.net` (the owner) and the addresses the owner adds on the admin's Staff tab.
- **News**: a draft is seen by staff only. Publishing puts it on `/news`, its own page (`/news/<address>.html`), the
  home page, `/sitemap.xml` and the RSS feed (`/news/rss.xml`). The address can't be changed once saved. Give
  the full date (`2026-11-09`) and a real photo at least 1200px wide. `Dispatch` and `Event` get their own colour.
- **Videos**: upload to YouTube first, then paste the link, in any form YouTube gives it. The newest comes first.
- **Enquiries**: everyone who left a name and a mobile number or email to download a document from the site,
  newest first. A visitor is asked once; their later downloads are listed too.

| Part                                      | Where                                                         |
| ----------------------------------------- | ------------------------------------------------------------- |
| The admin's screens                       | `app/admin/Admin.tsx`                                         |
| What the public pages read                | `lib/news.ts`, `lib/videos.ts`, through `lib/firestore.ts`    |
| Who may read and write (the actual lock)  | `firestore.rules`, `storage.rules`                            |
| Photos added in the admin                 | Firebase Storage; `scripts/news-photos.mjs` copies them into the site before each build |

`content/news.json` and `content/videos.json` are the content as it was before the admin; `scripts/seed.mjs`
copied them into the database. If the database can't be read, the build stops.

### Firebase

The admin's data is in the Firebase project **`tavron-web-dev`** (Google account `tavron34@gmail.com`, made for the website and handed to Tavron at launch): Firestore for
the news, videos and staff list, Google sign-in, and Storage for photos.

> **`tavron-3fa96` is a different project. It runs the live tavron.net and its enquiry form. Never deploy to
> it or change anything in it from this repo.**

- After changing a rules file: `npm run rules` (tests `firestore.rules`, then deploys both rules files).
  `npm run test:rules` only tests. Both need the Firebase CLI (`npm i -g firebase-tools`), logged in.
- Photo upload needs billing linked to `tavron-web-dev` and Storage switched on in the Firebase console,
  then `npm run rules` once. Until then the rest of the admin works and photos can't be added.
- Before the admin is used on a new address (a Vercel address, tavron.net), add that address in the Firebase
  console under Authentication → Settings → Authorized domains, or Google sign-in is refused there.

### Vercel

A push to `main` builds and publishes the review copy on Vercel. `vercel.json` gives it the headers and `/admin`
address that `firebase.json` gives Firebase. The Vercel project sets `TAVRON_REVIEW=1`, which lets the build go
through with `{{…}}` fields left in (shown as yellow marks) and marks every page noindex (`lib/site.ts`). Remove
that setting before Vercel serves the real site. News published in the admin appears after the next deploy.

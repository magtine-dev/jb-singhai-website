# JB Singhai Nig. Limited — website

Static website for JB Singhai Nig. Limited (RC 973528), Block No 2 Gabe Street, Wuse Zone 2, Abuja.
Tel 0803 495 4499, 0808 494 0008, jbsinghailtd@gmail.com
Plain HTML, CSS and JavaScript — no build step, no framework.

## Folder structure

```
index.html            Home page
privacy.html          Privacy Policy (Nigeria Data Protection Act 2023)
terms.html            Terms of Use
404.html              Page-not-found page (used automatically by Vercel)
favicon.ico
vercel.json           Clean URLs, caching and security headers for Vercel
robots.txt
assets/
  css/style.css       All styles
  js/main.js          Menu, services, forms (set your form endpoint here)
  img/logo/           Logo, favicons, app icon
  img/photos/         Website photos (see CREDITS.md)
  img/og-image.jpg    Image shown when the site is shared on WhatsApp, LinkedIn, etc.
scripts/
  fetch-images.mjs    Downloads the photos into assets/img/photos
```

## Images

- `assets/img/photos/` holds all website photos (stored in the repo, no external links). See `CREDITS.md`.
- `assets/img/logo/` holds the logo and favicon. SVG versions are served automatically if a PNG is missing (see `vercel.json`).
- To re-download the photos, run `node scripts/fetch-images.mjs`, or run the **Fetch website photos** workflow from the GitHub Actions tab.

## Preview locally

Open `index.html` in a browser, or run `npx serve .` and visit http://localhost:3000.

## Work on it locally

```
git clone https://github.com/magtine-dev/jb-singhai-website.git
cd jb-singhai-website
npx serve .
```

## Host on Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repo.
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Add your domain under **Settings → Domains**.

## Switching on the contact form and newsletter

The forms validate input but need a service to deliver messages. Create a free form at
[Formspree](https://formspree.io) (or similar), then paste its URL into `assets/js/main.js`:

```js
const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
const NEWSLETTER_ENDPOINT = 'https://formspree.io/f/yyyyyyy';
```

Until then, the contact form opens the visitor's email app with their enquiry addressed to jbsinghailtd@gmail.com.

## Still to add

- Social media links, if any.
- Real client testimonials, if you want a testimonials section.

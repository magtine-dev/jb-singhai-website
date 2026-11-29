# JB Singhai Nig. Limited — website

Static website for JB Singhai Nig. Limited (RC 973528), Block No 2 Gabe Street, Wuse Zone 2, Abuja.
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

## 0. Image files

Logos, favicons and the share image live in `assets/img/logo/`, `assets/img/og-image.jpg` and `favicon.ico`.
If they are missing from the repo, upload them on GitHub with **Add file → Upload files** (drag the folders in so the paths stay the same).

## 1. Download the photos (once)

From this folder, with Node.js 18+ installed:

```
node scripts/fetch-images.mjs
```

This saves 11 photos into `assets/img/photos/`. Commit them with the rest of the site.
(Until you do, the site loads the same photos directly from Pexels, so nothing looks broken.)

## 2. Preview locally

Open `index.html` in a browser, or run `npx serve .` and visit http://localhost:3000.

## 3. Work on it locally

```
git clone https://github.com/magtine-dev/jb-singhai-website.git
cd jb-singhai-website
node scripts/fetch-images.mjs
git add assets/img/photos
git commit -m "Add website photos"
git push
```

## 4. Host on Vercel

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

Until then, the forms tell visitors to contact the office instead of pretending to send.

## Still to add

- Company phone number and email (top bar, contact section, footer, Privacy Policy).
- Social media links, if any.
- Real client testimonials, if you want a testimonials section.

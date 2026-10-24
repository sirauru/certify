# Certify

A free online certificate generator. Pick a template, edit everything on the page, download a print-ready PDF, and give each saved certificate a link and a QR code that opens a public page for it.

**Live site:** https://certify-free-online.vercel.app


![Landing page](docs/screenshots/landing.png)
![Layout editor](docs/screenshots/editor.png)

## Features

**Designing**
- 11 templates: Academic Excellence, Course Completion, Employee of the Month, Workshop Participation, Outstanding Achievement, Royal Diploma, Corporate Merit, Gold Luxury, Tech Bootcamp, Creative Wave, and Star Student.
- Live preview while you type. Change the type, heading, recipient, description, date, colors, and logo.
- Up to three signers, each with a name, a role, and a signature that is uploaded or drawn with a mouse, finger, or stylus.
- Several certificates in one project. Add, duplicate, reorder, and delete pages.

**Layout editor**
- Drag, resize, and layer every element. Show, hide, and reorder layers.
- Text toolbar with font, size, bold, color, and alignment. Double-click any text to edit it on the canvas.
- Opacity for every element except the QR code.
- Add text, images, shapes, decorative badges, and a QR code.
- Corner artwork of each template is its own layer, so it can be moved or removed. The border can be selected and removed from the canvas.
- Undo and redo, snap to grid, and an optional grid overlay.

**Exporting and sharing**
- PDF in A4 landscape at three quality levels, as sharp PNG or smaller JPEG. Download one page or every page in a single PDF.
- Saved certificates get a public link and a QR code. The public page shows the saved certificate and confirms it was created on Certify. It does not confirm who issued it or whether its details are true.

**Accounts**
- Sign up and log in with email or Google, with inline form validation.
- Projects save automatically and reopen from **My Certificates**, where they can be previewed, renamed, duplicated, and deleted.
- Uploaded images are compressed in the browser before they are stored.

**Other**
- Works on desktop, tablet, and phone.
- Landing page, privacy policy, and terms of service.
- Per-page titles, sitemap, robots rules, and social share tags.

## Tech stack

| Area | Choice |
|---|---|
| Framework | React with Vite, plain JavaScript |
| Routing | React Router (declarative mode) |
| Styling | Plain CSS with custom properties |
| Backend | Supabase: Auth, Postgres with Row Level Security, Storage |
| Hosting | Vercel |
| PDF | `html-to-image` and `jspdf` |
| QR codes | `qrcode` |
| Icons | `lucide-react` |
| Linting | ESLint |

## Getting started

### Requirements

- A current LTS version of Node.js
- A free Supabase project
- (Optional) A Google Cloud OAuth client, for Google sign-in

### 1. Install

```bash
git clone <https://github.com/R1-LEGENDARY/Certify.git>
cd certify
npm install
```

### 2. Environment variables

Create a file named `.env` in the project root:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
VITE_PUBLIC_SITE_URL=https://your-live-address
```

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` come from your Supabase project (**Connect → Framework**).
- `VITE_PUBLIC_SITE_URL` is the address used in share links and QR codes. Leave it out to use whatever address the app is running on.
- Everything beginning with `VITE_` is bundled into the public site. Never put a secret key, a database password, or the Google client secret in these files.
- `.env.example` lists the names.

### 3. Set up Supabase

In the Supabase dashboard, create a project, then:

1. **Data API settings:** keep the Data API on. Turning off "Automatically expose new tables" and turning on "Automatic RLS" is recommended, and the SQL below already grants access explicitly.
2. **SQL Editor:** run these files from the `supabase/` folder once, in this order:
   1. `schema.sql`: tables, security rules, and the profile trigger
   2. `storage.sql`: the public `certificate-assets` image bucket and its rules
   3. `verify.sql`: the public lookup used by certificate pages
   4. `profile-name.sql`: uses a Google account's name for new profiles
3. **Authentication → URL Configuration:** set the Site URL, and add `http://localhost:5173/**` and your live address followed by `/**` to the Redirect URLs.
4. **Authentication → Providers:** email is on by default. For development, turn **Confirm email** off, because the built-in email sender is limited. Turn it back on, with your own email provider, before real users sign up.

Running the SQL files a second time on the same project fails with "already exists". For future database changes, add a new SQL file instead of editing the old ones.

### 4. Google sign-in (optional)

1. In Google Cloud Console, configure the OAuth consent screen and create an OAuth client of type **Web application**.
2. Add this as an authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`.
3. In Supabase, open **Authentication → Providers → Google**, enable it, and paste the client ID and client secret there.

The client secret belongs only in the Supabase dashboard. While the Google app is in Testing mode, only the accounts you add as test users can sign in.

### 5. Run it

```bash
npm run dev
```

Open http://localhost:5173.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs ESLint |

## Project structure

```
public/           robots.txt, sitemap.xml, favicon, and the share image
supabase/         SQL for tables, storage, and the public certificate lookup
src/
  components/     Editor canvas, panels, dialogs, forms, and template artwork
  context/        Auth, settings, and confirmation-dialog providers
  data/           Templates, default layout, settings, and sample text
  hooks/          Auth, form validation, project saving, and page metadata
  lib/            Supabase client, projects, uploads, and verification
  pages/          Landing, editor, login, signup, certificates, verify, and legal
  utils/          PDF export, image compression, and layer ordering
```

## How it works

- **Layout.** Every part of a certificate is an element positioned in percentages of the page, so the same layout renders at any size: the small preview, the editor, a phone, and the PDF. Template designs are CSS and inline SVG, and they use the primary and secondary colors you pick.
- **PDF export.** Each page is rendered off-screen at a fixed size, captured as an image, and added to a PDF. The PDF contains images, so its text can't be selected or searched.
- **Saving.** A project is one row in `projects`, and each page is one row in `certificates` with its layout stored as JSON. Row Level Security limits every row to its owner. Images go in a storage bucket, in a folder named after the user.
- **Public certificate pages.** Each page gets a random 16-character code. The verify page calls one database function that returns a single certificate for a code, and no table is readable by anonymous visitors. Images shown on a public page are limited to this project's own storage.
- **Share links and QR codes.** Both are built from `VITE_PUBLIC_SITE_URL` plus `/verify/<code>`. A QR code is printed with its address, so choose your permanent domain before handing out real certificates.

## Deploying to Vercel

1. Push the repository to GitHub, then import it in Vercel. The Vite preset and the default build settings (`npm run build`, output `dist`) are correct.
2. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_PUBLIC_SITE_URL` as environment variables, using the **Config** type, then deploy. Environment variables are baked in at build time, so redeploy after changing any of them.
3. In Supabase, add the production address to **Site URL** and **Redirect URLs**.

`vercel.json` makes direct visits and refreshes on routes like `/login` work, and adds security headers. If you move to a custom domain, also update `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `VITE_PUBLIC_SITE_URL`.

## Security notes

- The Supabase publishable key is meant to be public. Row Level Security is what protects the data, so keep it on for every table.
- Never expose the Supabase secret or service role key in this app.
- Certificate pages and uploaded images are public to anyone who has the address. Don't put anything on a certificate that you don't want others to see.
- SVG uploads are rejected, and uploads are limited to PNG, JPG, and WebP.

## License

No license has been chosen yet. Until one is added, all rights are reserved.
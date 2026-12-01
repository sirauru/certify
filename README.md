<div align="center">

# Certify | Free Online Certificate Generator

Pick a template, change anything on the page, and download an A4 PDF. Saved certificates get a public link and QR code that open a page confirming the certificate exists.

![React](https://img.shields.io/badge/React-149eca?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646cff?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3ecf8e?style=flat-square&logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

[![Live](https://img.shields.io/badge/Live-certify--free--online.vercel.app-86d9b4?style=for-the-badge&logo=vercel&logoColor=black)](https://certify-free-online.vercel.app)

</div>

---

![Landing page](docs/screenshots/landing.png)

## What it is

A certificate maker for awards, diplomas, course completions, and similar documents. Design in the browser, export a PDF, and save projects to an account. Each saved certificate gets a unique link and QR code that open a public page.

The public page confirms that a certificate was created and saved on Certify. It does not confirm who issued it or whether its details are true.

![Certificate editor](docs/screenshots/editor.png)

## How it works

| Step | What happens |
| --- | --- |
| 1. Choose | Pick one of eleven templates. Each brings its own type, border, artwork, and colors |
| 2. Customize | Fill in the type, heading, recipient, description, date, colors, logo, and up to three signers |
| 3. Edit layout | Open the canvas editor to move, resize, layer, and style any element, or add new ones |
| 4. Export | Download one page or the whole project as an A4 landscape PDF |
| 5. Share | Signed-in users save the project and copy a public link for any certificate |

## Templates

| Template | Suited to |
| --- | --- |
| Academic Excellence | Academic awards and recognition |
| Course Completion | Courses and training programs |
| Employee of the Month | Workplace recognition |
| Workshop Participation | Workshops and events |
| Outstanding Achievement | Personal or professional accomplishments |
| Royal Diploma | Formal diplomas |
| Corporate Merit | Professional contributions |
| Gold Luxury | Premium awards |
| Tech Bootcamp | Technical training programs |
| Creative Wave | Creative and community recognition |
| Star Student | Classroom achievements |

## Editor

| Feature | Details |
| --- | --- |
| Elements | Move, resize, show, hide, reorder, and change opacity and scale |
| Add | Text, images, rectangles, circles, lines, decorative assets, and one QR code per page |
| Assets | Badges, ribbons, dividers, corners, and icons, painted with the page colors |
| Text | Font face, size, bold, color, and alignment. Double-click to edit in place |
| Signatures | Upload an image, or draw one with a mouse, finger, or stylus. Drawings are cropped automatically |
| History | Undo and redo per page. A whole drag counts as one step |
| Grid | Snap to 1%, 2.5%, or 5%, with an optional grid overlay |
| Pages | Duplicate, reorder, and delete pages. Each page has its own template and layout |

### Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Ctrl+Z` | Undo |
| `Ctrl+Y` or `Ctrl+Shift+Z` | Redo |
| `Delete` | Remove the selected element |
| Arrow keys | Move the selected element by 1%. Hold `Shift` for 5% |
| `Enter` | Start editing the selected text. Saves when pressed again |
| `Escape` | Cancel a text edit |

## Export

| Option | Values |
| --- | --- |
| Paper | A4 landscape, one certificate per page |
| Quality | Standard (1400 px), High (2000 px), Print (3000 px) |
| Image format | PNG for sharp output, JPEG for smaller files |
| Scope | The current page, or every page in one file |

Settings are stored in the browser only. They also cover snap, grid, and autosave.

## Accounts and saving

- Sign up with email or Google
- Guests can design and download without an account
- Projects autosave 2 seconds after a change, or only on the Save button when autosave is off
- A warning shows before leaving the page with unsaved changes
- My Certificates lists projects with previews, and supports rename, duplicate, and delete
- Images are uploaded to storage on save. Guests keep them in the browser only

## Public certificate page

| Item | Details |
| --- | --- |
| Link | `/verify/` followed by a random 16-character code |
| Shows | The saved certificate, the recipient, and the issue date |
| Version | Always the latest saved version. Editing a printed certificate changes what its link shows |
| Deleting | Deleting the project makes the link stop working |
| Images | Only images from the project's own storage are shown on public pages |
| Indexing | Marked `noindex` |

## SEO

| Item | Details |
| --- | --- |
| Page meta | Title, description, and canonical URL set per page |
| Social | Open Graph and Twitter card tags with a 1200 x 630 share image |
| Structured data | JSON-LD `WebApplication` on the landing page |
| Crawlers | `robots.txt` and `sitemap.xml` for `/`, `/editor`, `/privacy`, and `/terms` |
| Noindex | Public certificate pages, saved projects, My Certificates, login, signup, and 404, through a meta tag and an `X-Robots-Tag` header |
| Headers | `nosniff`, strict referrer policy, frame denial, and a locked-down permissions policy |

## Routes

| Route | What it does |
| --- | --- |
| `/` | Landing page with a live demo |
| `/editor` | Editor for a new certificate |
| `/project/:projectId` | Editor for a saved project |
| `/verify/:code` | Public certificate page |
| `/certificates` | Saved projects. Requires login |
| `/login`, `/signup` | Email and Google sign-in |
| `/privacy`, `/terms` | Legal pages |
| `/sitemap.xml`, `/robots.txt` | Static crawler files |

## Limits

| Limit | Value |
| --- | --- |
| Pages per project | 20 |
| Added elements per page | 20 |
| Signers per page | 3 |
| Image upload | PNG, JPG, or WebP up to 10 MB. SVG is rejected |
| Stored image | Resized to WebP, up to 1200 px (800 px for signatures), 2 MB bucket limit |
| Saved data per certificate | 200,000 characters |
| Project name | 120 characters |

## Privacy

Certificate pages and their uploaded images are public to anyone with the link. Saved projects are protected with Supabase Row Level Security, so only the owner can open them for editing. No ad or analytics trackers are used. Private details should be kept off certificates.

## Built with

| Area | Tools |
| --- | --- |
| Framework | React, Vite, React Router |
| Language | JavaScript |
| Auth, database, storage | Supabase |
| PDF export | html-to-image, jsPDF |
| QR codes | qrcode |
| Icons | lucide-react |
| Hosting | Vercel |

## Getting started

Requirements: Node.js 20.19 or newer, npm, and a Supabase project.

```bash
git clone https://github.com/sirauru/certify.git
cd certify
npm install
```

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Run the SQL files in the Supabase SQL editor, in this order:

| Order | File | Purpose |
| --- | --- | --- |
| 1 | `supabase/schema.sql` | Tables, triggers, and Row Level Security |
| 2 | `supabase/profile-name.sql` | Profile name from signup, Google, or the email prefix |
| 3 | `supabase/verify.sql` | Public lookup by verify code |
| 4 | `supabase/storage.sql` | Public image bucket and upload rules |

Start the dev server:

```bash
npm run dev
```

Open http://localhost:5173.

## Environment variables

| Name | Mark | Description |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Required | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Required | Supabase publishable key |
| `VITE_PUBLIC_SITE_URL` | Recommended | Public site URL with `https://`. Used for verify links, QR codes, and canonical tags. Falls back to the current address |

Google sign-in needs the Google provider turned on in Supabase, with the site URL added to the allowed redirects. On Vercel, add the same variables under Project Settings, Environment Variables, then redeploy.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |

<details>
<summary><strong>Project structure</strong></summary>

```
public/                   Favicon, share image, robots.txt, sitemap.xml
supabase/                 SQL for tables, policies, lookup, and storage
src/
  components/             Editor, canvas, preview, template list, auth, and layout UI
  context/                Auth, settings, and confirm dialog providers
  data/                   Templates, default layout, assets, settings, and site details
  hooks/                  Auth, project sync, undo history, pages, and form validation
  lib/                    Supabase client, projects, verify lookup, uploads, and validators
  pages/                  Landing, editor, certificates, verify, auth, and legal pages
  utils/                  PDF export, image compression, layer order, and SVG painting
  App.jsx                 Routes
  main.jsx                Providers and entry point
vercel.json               Rewrites and security headers
```

</details>
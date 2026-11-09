# Certify

Design certificates that are ready to share and print. Certify is a free online certificate maker for awards, diplomas, course completions, and more. Each saved certificate can have its own public page and QR code.

Check it out [here](https://certify-free-online.vercel.app)

![Certify landing page](docs/screenshots/landing.png)

![Certificate editor](docs/screenshots/editor.png)

## What it is

Certify brings certificate design, export, and sharing together in one place. Start with a template, personalize the layout, and export a polished certificate as a PDF.

For saved certificates, Certify can also create a unique link and QR code that open a public page. That page confirms the certificate was created on Certify; it does not verify who issued it or whether its details are true.

## Templates

Eleven starting designs for different occasions:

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

## Design and layout

- Edit the certificate with a live preview
- Personalize the certificate type, title, recipient, description, date, colors, and logo
- Add up to three signers with names, roles, and uploaded or drawn signatures
- Move, resize, reorder, show, hide, and adjust the opacity of design elements
- Add text, images, shapes, decorative assets, and QR codes
- Use text styling, snap-to-grid, grid overlay, undo, and redo
- Keep multiple certificates together in a project

## Export and sharing

- Export a single certificate or an entire project
- Download an A4 landscape PDF, with one certificate per page
- Choose standard, high, or print quality and PNG or JPEG rendering for the PDF
- Give each saved certificate its own public link and QR code
- Open a public certificate page without an account

## Privacy and trust

- Certificate pages and their uploaded images are public to anyone with the link
- The public page confirms that a certificate was created on Certify, not that its issuer or claims are authentic
- Uploaded images are compressed in the browser before storage
- Image uploads accept PNG, JPG, and WebP; SVG uploads are rejected
- Account-owned projects and files are protected with Supabase Row Level Security

## Built with

React, Vite, Supabase, and Vercel. Certificate exports use `html-to-image` and `jspdf`; QR codes use `qrcode`.
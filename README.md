Tourisfied - V1 (single-language English) - Simple Vite React prototype
=======================================================================

What’s included:
- Homepage (premium visual layout)
- Search bar for cities/providers
- City pages with provider cards
- Join page (contact form) — submits to mailto: by default
- Simple admin panel at /admin protected by a password in /src/config.js
- Easy deploy on Vercel / Netlify (see instructions)

Quick start (locally):
1. Install node 18+ and npm/yarn.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:5173

Deploy on Vercel:
1. Push this repo to GitHub.
2. Import project on Vercel (it will detect Vite). Set build command `npm run build` and output `dist`.

Admin password:
- Default password is set in src/config.js as ADMIN_PASSWORD. Change before publishing.

Notes:
- This is a lightweight prototype. To add a database or CMS, swap the static data in src/data/providers.js with an API or headless CMS.

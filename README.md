# Arvex CRM

Arvex CRM is a simple mobile + web app by **Arvex Technologies** to manage clients, follow-ups, sales and marketing in one place. Made for small businesses and startups in Tamil Nadu and online across India.

Built with **Next.js** (App Router) and React. `index.html` is kept for reference; the Next.js app in `app/` is the main app.

## Features

- **Clients** — save client name, phone, WhatsApp, email, business and notes
- **Follow-ups** — follow-up date for every client, see who to call today
- **Sales** — track enquiry status: New, Follow-up, Won, Lost; sales value
- **Marketing** — ready WhatsApp message templates for offers and follow-ups
- **Website Check** — check any client website: does it open? Is it on Google? Mobile friendly?
- **WhatsApp & Call** — one-tap WhatsApp and call buttons for every client
- **Search** — find any client fast
- **Local storage** — data is saved safely in your browser (localStorage), no server needed
- **Mobile + Web** — fully responsive, works on phone and computer

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy

Deploy free on **Vercel**: import this GitHub repo (`arultechleaf/arvex-crm`) in Vercel, framework preset **Next.js**, then Deploy. No environment variables needed.

## Project structure

- `app/page.js` — CRM UI (client component, localStorage)
- `app/layout.js` — root layout + metadata
- `app/globals.css` — styles
- `next.config.js`, `package.json`
- `index.html` — original single-file version, kept for reference

## Contact

Arvex Technologies — Website & Mobile App Developer in Tamil Nadu

- WhatsApp / Call: +91 90254 41372
- Website: https://arvex-technology.vercel.app

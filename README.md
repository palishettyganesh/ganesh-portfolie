# Ganesh Palisetty — Portfolio Platform

A production-ready personal portfolio for **Ganesh Palisetty** — Full-Stack Web Developer · Android Developer · Cloud Enthusiast — built as a premium, dark, interactive digital product rather than a template.

```
ganesh-portfolio/
├── frontend/   React + Vite + Tailwind + Framer Motion
└── backend/    Node.js + Express + MongoDB Atlas + Cloudinary (JWT-secured API)
```

## What's included

**Public site**
- Cinematic hero with an animated interactive terminal, availability indicator, and CTAs
- Credibility strip, About, an interactive skills ecosystem with category filters, and a technology constellation diagram
- Projects pulled live from MongoDB, with category/search filters and full case-study pages (`/projects/:slug`) including an interactive architecture diagram
- Experience/journey timeline, Leadership, and a six-step "How I Build" process
- Contact form (with honeypot + rate limiting) with a premium success state, plus call/WhatsApp/email/GitHub/LinkedIn
- A rule-based "Ask Ganesh's AI" assistant that only answers from real, published portfolio data — it never invents experience or projects
- ⌘K / Ctrl+K command palette, custom cursor (desktop, motion-safe), dark/light theme with system detection, branded loading screen, and 404/500 pages
- Full SEO: meta tags, Open Graph/Twitter cards, JSON-LD, sitemap, robots.txt
- Respects `prefers-reduced-motion` throughout and is keyboard-accessible

**Admin Portal (`/admin`)**
- JWT-authenticated login (httpOnly cookie + bearer token support), rate-limited
- Dashboard overview, full Projects CRUD (with case-study fields and architecture steps), Messages inbox (read/unread, search, delete), Skills manager, Experience manager, Cloudinary-backed Media library, and a Profile manager that edits the entire public site's content — no code changes required

**No fabricated content.** Only the information you actually provided (name, contact, university, skills) is pre-filled. There are no fake stats, employers, clients, or testimonials anywhere — projects start empty and are meant to be added for real through the Admin Portal.

---

## 1. Prerequisites

- Node.js 18+
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A free [Cloudinary](https://cloudinary.com) account (for project images/video and the resume file)

## 2. Backend setup

```bash
cd backend
cp .env.example .env
# edit .env: MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD, Cloudinary keys
npm install
npm run seed     # creates your admin account + seeds real skill/profile data (no fake projects)
npm run dev       # http://localhost:5000
```

Generate a strong `JWT_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## 3. Frontend setup

```bash
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev             # http://localhost:5173
```

Visit `http://localhost:5173`, then `http://localhost:5173/admin` to log in with the admin credentials you set in `.env` and start adding real projects, your resume link, and social links.

## 4. Production build

```bash
cd frontend && npm run build   # outputs static files to frontend/dist
```

Deploy `frontend/dist` to any static host (Vercel, Netlify, Cloudflare Pages) and the `backend/` folder to any Node host (Render, Railway, Fly.io). Set `CLIENT_URL` in the backend `.env` to your deployed frontend URL, and `VITE_API_URL` in the frontend `.env` to your deployed API URL before building.

## 5. Security notes

- Passwords are hashed with bcrypt; JWTs are signed with a secret you generate — never commit `.env`
- Helmet, CORS allow-listing, rate limiting (global + strict on login/contact), Mongo query sanitization, and XSS input cleaning are all wired in by default
- Cloudinary/MongoDB/JWT credentials are read from environment variables only and are never sent to the frontend
- `/admin` is disallowed in `robots.txt`, and every write route on the API requires a valid JWT

## 6. Adding your first project

1. Log in at `/admin`
2. Go to **Media** and upload a thumbnail/screenshots (requires Cloudinary keys in `.env`) — copy the URLs
3. Go to **Projects → New project**, fill in the case-study fields (challenge, solution, results, architecture steps, etc.), paste the media URLs, and save
4. It appears instantly on the public site and gets its own `/projects/your-slug` case-study page

---

Built to prioritize typography, spacing, composition, real project evidence, and engineering depth over decoration — a personal technology brand, not a template.

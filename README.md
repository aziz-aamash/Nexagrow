# NexaGrow — Company Website (React + Express + Neon Postgres)

Animated, client-attracting website for a web development company, with an admin panel.

**Stack:** React (Vite) · Node.js + Express · Prisma ORM · Neon (serverless Postgres) · Framer Motion · JWT auth

## Features

**Public website**
- Intro loading animation, particle-network background, cursor glow, scroll progress bar
- Hero with typewriter text, animated code window and floating chips
- Services (3D tilt cards, loaded from the database), process, why-us, tech marquee
- Projects gallery with category filter and detail modal (added from the admin panel)
- Customer reviews: star rating + message, average rating summary
- Contact form (saved to the database) and quick links
- Animated WhatsApp chat button (+92 312 4993886), plus Email, Instagram and TikTok links

**Admin panel** (`/admin`)
- Secure login (JWT, bcrypt, rate-limited)
- Add / edit / delete projects (image upload or URL)
- Add / edit / delete services (so you can add new facilities any time)
- View, mark read, reply to and delete contact-form messages
- Hide / approve / delete customer reviews
- Change admin password

## Setup

Requirements: Node.js 18+ and a free Neon account (https://neon.tech).

### 1. Create the Neon database
1. Create a Neon project, then open **Connect** in the dashboard.
2. Copy the **pooled** connection string (host contains `-pooler`) → `DATABASE_URL`.
3. Turn pooling off in the same dialog and copy the **direct** string → `DIRECT_URL`.

### 2. Backend
```bash
cd server
npm install                 # also runs `prisma generate`
cp .env.example .env        # fill DATABASE_URL, DIRECT_URL, JWT_SECRET, ADMIN_PASSWORD
npm run db:push             # creates the tables in Neon
npm run seed                # creates the admin account + 4 default services
npm run dev                 # API on http://localhost:5000
```

### 3. Frontend (new terminal)
```bash
cd client
npm install
npm run dev                 # site on http://localhost:5173
```

- Website: http://localhost:5173
- Admin login: http://localhost:5173/admin/login
  (email and password are `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env`)
- Browse the data any time with `npm run studio` (in `server`).

## Adding your projects
Log in to `/admin` → **Projects** → fill the form (title, description, category, tech stack, live URL, screenshot) → **Add project**. It appears on the website instantly.

## Deployment
- **Single server:** run `npm run build` in `client`, then start `server` — it serves `client/dist` automatically.
- **Separate hosts:** deploy the frontend (Vercel/Netlify) with env `VITE_API_URL=https://your-api-domain`, and set `CLIENT_URL` on the API to the frontend URL.
- On the host, set the same environment variables as `.env` and run `npm run db:push` once (or run it from your machine against the same Neon database).
- Uploaded images are stored in `server/uploads`. On hosts with a temporary disk (Render free, Railway, Heroku) use the **image URL** field instead, or attach a persistent disk.
- Neon's free tier suspends the database when idle, so the first request after a quiet period can take a second or two.

## Reviews moderation
`REVIEWS_AUTO_APPROVE=true` (default) publishes reviews instantly. Set it to `false` to require approval in the admin panel first.

## Customising
- Company contact details: `client/src/config.js`
- Colors: CSS variables at the top of `client/src/index.css`
- Database tables: `server/prisma/schema.prisma` (run `npm run db:push` after changes)

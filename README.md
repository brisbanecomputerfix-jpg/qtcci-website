# QTCCI Website — Queensland Turkish Chamber of Commerce & Industry

Modern full-stack Next.js (App Router, TypeScript, Tailwind CSS) + Prisma web platform migrated from `qtcci.org.au` (WordPress/Elementor).

## Key Features
- **QLD–Türkiye Live Pulse Bar**: Live Brisbane (AEST) & Istanbul (TRT) dual clocks, business-hours overlap badge, cached AUD ⇄ TRY live converter (`/api/exchange-rate`), and bilingual **EN / TR** toggle.
- **Migrated Authentic Content & Corrected Architecture**: All 8 Founding & Board Members, 4 editorial pillars (*Inform, Guide, Connect, Enhance*), corrected Services & Seminars pages (fixing the WordPress swap), and official V2 Membership PDFs.
- **Member Database & Portal (`/portal`)**: JWT-cookie authentication, profile management synced with the public directory, and an interactive **Digital Member Card** with scannable QR verification (`/api/member/card-qr`).
- **Searchable Business Directory (`/directory`)**: Filter verified QTCCI members by industry, location, tier, or keyword.
- **Seminars & Events Hub (`/seminars`)**: Filterable events, member/guest RSVP, and RFC 5545 `.ics` calendar downloads (`/api/seminars/[id]/ics`).
- **Trade & Partnership Board (`/trade-board`)**: Bilateral B2B import/export & joint-venture listings.
- **Online Membership Application (`/membership`)**: Interactive Corporate ($500/yr), Individual ($100/yr), and Student (Free) application form alongside the V2 PDFs.
- **Board Admin Console (`/admin`)**: Approve/reject membership applications (automatically issuing `QTCCI-YYYY-XXXX` member IDs), manage members, publish seminars, and review inquiries.

## Local Development (SQLite)
```bash
npm install
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

### Demo Accounts (Seeded)
- **Member**: `member@qtcci.org.au` / `QtcciMember2026!`
- **Admin**: `admin@qtcci.org.au` / `QtcciAdmin2026!`

## Coolify / Docker Deployment (PostgreSQL)
1. Use `docker-compose.yml` or build with `--build-arg USE_POSTGRES=true` so `prisma/schema.postgres.prisma` is activated.
2. Set environment variables: `DATABASE_URL`, `JWT_SECRET`, and `NEXT_PUBLIC_SITE_URL=https://qtcci.org.au`.
3. Run `npx prisma db push` and `npx tsx prisma/seed.ts` once against the PostgreSQL database.

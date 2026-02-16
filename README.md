# Zamek.ai

The AI operating system for service businesses. Automate intake, scheduling, dispatch, CRM sync, and customer communication with intelligent workflow orchestration.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Linting:** ESLint (next/core-web-vitals)
- **Runtime:** Node.js (default)

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command         | Description                |
| --------------- | -------------------------- |
| `npm run dev`   | Start dev server           |
| `npm run build` | Production build           |
| `npm run start` | Start production server    |
| `npm run lint`  | Run ESLint                 |

## Project Structure

```
src/
├── app/                 # App Router pages & layouts
│   ├── layout.tsx       # Root layout (navbar + footer)
│   ├── page.tsx         # Landing page
│   ├── pricing/         # Pricing page
│   ├── about/           # About page
│   ├── contact/         # Contact / demo request form
│   ├── privacy/         # Privacy policy
│   └── terms/           # Terms of service
├── components/          # Shared UI components
│   ├── navbar.tsx
│   ├── footer.tsx
│   ├── button.tsx
│   └── card.tsx
```

## Environment Variables

Create a `.env.local` file in the project root:

```env
# Base URL for metadata and OG tags
NEXT_PUBLIC_APP_URL=https://zamek.ai

# Add future keys here:
# DATABASE_URL=
# NEXT_PUBLIC_ANALYTICS_ID=
# SMTP_HOST=
# SMTP_PORT=
# SMTP_USER=
# SMTP_PASS=
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no extra configuration needed.
4. Add environment variables in the Vercel dashboard under **Settings > Environment Variables**.
5. Deploy.

The app uses the default Node.js runtime. No `vercel.json` is required.

## CI/CD

A GitHub Actions workflow is included at `.github/workflows/ci.yml`. It runs on every push and PR to `main`:

1. Install dependencies
2. Lint
3. Build

## Adding a Database (Future)

The project is structured to easily add a database later:

1. Install your ORM of choice (e.g., Prisma, Drizzle).
2. Add a `src/lib/db.ts` for the database client.
3. Create API routes in `src/app/api/` for data operations.
4. Set `DATABASE_URL` in your environment variables.

## License

Proprietary. All rights reserved.


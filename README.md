# Postmark Deliveries

> Auto-branded social post SaaS. Upload your logo and colours once. Every festival, holiday, and local moment, Postmark designs the post and delivers it to your WhatsApp every morning at 8 AM — ready to share, on-brand, done.

## 🚀 Overview

**Postmark Deliveries** is a full-stack Next.js web application that automates festival & holiday marketing for local businesses. It generates branded social media posts (with AI captions) and delivers them on a schedule, eliminating the manual design work businesses do before every holiday.

### Key Features

- **Brand Profiles** — Set your logo, colours, and tone once. Every generated post inherits them automatically.
- **Festival Calendar** — Regional & national holidays for India (Diwali, Onam, Republic Day, and more) plus international events.
- **AI-Powered Captions** — Niche-aware captions via Google Gemini (`gemini-1.5-flash`) that match your industry's voice.
- **Automated Image Generation** — Server-side branded banner rendering via Satori → SVG → resvg → PNG pipeline.
- **Scheduled Delivery** — Daily Inngest cron generates posts 3 days ahead and pushes them via a delivery webhook (WhatsApp integration).
- **Post Library** — Browse, filter (Pending / Rendered / Delivered), and manage all generated posts.
- **Agency Mode** — White-label multi-client management from a single dashboard.
- **Secure Auth** — Email/password registration & login with PBKDF2 hashing, session tokens, and password reset flow.

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| **Language** | TypeScript |
| **UI** | React 19, Tailwind CSS v4, custom design system (TicketStub, Stamp, PostPreview) |
| **ORM / Database** | [Prisma 7](https://www.prisma.io) with PostgreSQL |
| **Image Rendering** | [Satori](https://github.com/vercel/satori), [@resvg/resvg-js](https://github.com/yisibl/resvg-js), [sharp](https://sharp.pixelplumbing.com) |
| **AI Captions** | [Google Gemini](https://ai.google.dev) — `gemini-1.5-flash` |
| **Background Jobs** | [Inngest](https://www.inngest.com) — daily cron functions |
| **Storage** | Local filesystem (dev) / S3 / Cloudinary (configurable) |

## 📁 Project Structure

```
post-maker/
├── prisma/
│   ├── schema.prisma          # Prisma models (User, Brand, Event, GeneratedPost)
│   └── migrations/            # SQL migrations
├── public/                    # Static assets
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing / marketing page
│   │   ├── pricing/           # Pricing page
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── forgot-password/   # Password reset request
│   │   ├── reset-password/    # Password reset with token
│   │   ├── dashboard/         # App dashboard (protected area)
│   │   │   ├── page.tsx       # Overview with stats & upcoming deliveries
│   │   │   ├── brand/         # Brand profile manager
│   │   │   ├── posts/         # Post library
│   │   │   ├── deliveries/    # Scheduled & past deliveries
│   │   │   ├── clients/       # Agency client management
│   │   │   └── settings/      # Delivery & notification settings
│   │   ├── sitemap.xml/       # SEO sitemap
│   │   ├── terms/             # Terms of Service page
│   │   ├── privacy/           # Privacy Policy page
│   │   └── api/               # REST API routes
│   │       ├── register/      # POST — create account
│   │       ├── login/         # POST — authenticate & set session cookie
│   │       ├── logout/        # POST — clear session
│   │       ├── me/            # GET — current user from session token
│   │       ├── forgot-password/# POST — generate reset token + send email
│   │       ├── reset-password/# POST — set new password with token
│   │       ├── brand/         # GET/PUT — fetch & save brand profile
│   │       ├── brand/setup/   # POST — upsert brand (legacy)
│   │       ├── settings/      # GET/PUT — delivery settings
│   │       ├── dashboard/stats/ # GET — dashboard stats + recent posts
│   │       ├── events/        # GET — festival calendar
│   │       ├── clients/       # GET/POST — agency clients
│   │       ├── clients/[id]/  # PATCH — update client status
│   │       ├── posts/feed/    # GET — list posts (session-auth)
│   │       ├── posts/[id]/    # PATCH — update post status
│   │       ├── posts/test-render/ # POST — test Satori image generation
│   │       └── inngest/       # Inngest webhook endpoint
│   ├── components/
│   │   ├── TicketStub.tsx     # Signature ticket-stub card component
│   │   ├── PostPreview.tsx    # Social post preview mockup
│   │   ├── SiteHeader.tsx     # Marketing site header
│   │   └── SiteFooter.tsx     # Marketing site footer
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client singleton
│   │   ├── auth.ts            # Session helpers (getSessionUser, requireUser)
│   │   ├── email.ts           # Email sender (webhook/console)
│   │   ├── image-engine.tsx   # Satori SVG → PNG banner generation
│   │   ├── ai-caption.ts      # Google Gemini caption generation
│   │   ├── storage.ts         # S3 / Cloudinary / local upload abstraction
│   │   └── utils.ts           # Shared helpers
│   ├── middleware.ts          # Auth guard for /dashboard routes
│   └── inngest/
│       ├── client.ts          # Inngest client
│       └── functions/
│           └── daily-post-generator.ts  # Daily cron: generate & deliver posts
```

## 🚦 Getting Started

### Prerequisites

- **Node.js** 20+ (npm 10+)
- **PostgreSQL** database (local or hosted — e.g. Neon, Supabase, RDS)
- **Google Gemini API key** for caption generation
- **Inngest account** for background cron jobs
- Optional: S3 / Cloudinary credentials for image storage in production

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/postmark-deliveries.git
cd postmark-deliveries

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your database URL, Gemini API key, and Inngest keys

# 4. Set up the database
npx prisma migrate deploy   # Apply existing migrations
npx prisma generate         # Generate Prisma Client

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## 🔐 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `GEMINI_API_KEY` | ✅ | Google Gemini API key for AI caption generation (https://aistudio.google.com/apikey) |
| `INNGEST_EVENT_KEY` | ✅ | Inngest event key (https://app.inngest.com) |
| `INNGEST_SIGNING_KEY` | ✅ | Inngest signing key |
| `STORAGE_TYPE` | ❌* | Storage backend: `local` (default), `s3`, or `cloudinary` |
| `LOCAL_STORAGE_DIR` | ❌ | Local upload dir (default: `/tmp/postmark-uploads`) |
| `S3_REGION` | ⚠️‡ | AWS region for S3 storage |
| `S3_ACCESS_KEY_ID` | ⚠️‡ | S3 access key |
| `S3_SECRET_ACCESS_KEY` | ⚠️‡ | S3 secret key |
| `S3_BUCKET` | ⚠️‡ | S3 bucket name |
| `S3_ENDPOINT` | ❌ | Custom S3-compatible endpoint (MinIO, B2, etc.) |
| `S3_PUBLIC_URL` | ❌ | Custom public URL base for uploaded files |
| `CLOUDINARY_CLOUD_NAME` | ⚠️‡ | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | ⚠️‡ | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | ⚠️‡ | Cloudinary API secret |
| `WHATSAPP_ACCESS_TOKEN` | ❌* | Meta access token for WhatsApp Business Cloud API |
| `WHATSAPP_PHONE_NUMBER_ID` | ❌* | WhatsApp Business phone number ID (from Meta Business Manager) |
| `WHATSAPP_API_VERSION` | ❌ | WhatsApp API version (default: `v18.0`) |
| `DELIVERY_WEBHOOK_URL` | ❌† | Fallback: if WhatsApp API is not configured, POSTs delivery payloads here |
| `EMAIL_WEBHOOK_URL` | ❌ | If set, password reset emails are POSTed here; otherwise logged to console |
| `NEXT_PUBLIC_APP_URL` | ❌ | App base URL for reset links (default: `http://localhost:3000`) |

\* Set `WHATSAPP_ACCESS_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID` to enable direct WhatsApp delivery.
† The webhook is only used as a fallback when WhatsApp API credentials are not set.

\* Defaults to `local`.
‡ Required only when the corresponding `STORAGE_TYPE` is selected.

## 🗄️ Database Schema

**Models:** `User`, `Brand`, `Event`, `GeneratedPost`, `DeliverySettings`, `Client`

- **User** — email/password (PBKDF2-hashed), session & reset tokens, subscription tier (`FREE` / `PRO` / `AGENCY`)
- **Brand** — business profile: name, industry, logo URL, primary color, website, phone (unique per user + business name)
- **Event** — calendar events: name, date, region, category (`FESTIVAL` / `NATIONAL_DAY` / `PROMO`), background template URL
- **GeneratedPost** — generated posts: image URL, AI caption, status lifecycle (`PENDING` → `RENDERED` → `DELIVERED`), deliveredAt
- **DeliverySettings** — one-to-one with User: delivery time, timezone, WhatsApp number, backup email, formats, notification toggles
- **Client** — agency clients: name, email, phone, business name, status (`ACTIVE` / `INACTIVE` / `PENDING`), linked to agency User

## ⚙️ How Post Generation Works

The core automation runs in [`src/inngest/functions/daily-post-generator.ts`](src/inngest/functions/daily-post-generator.ts), triggered by a daily cron (`0 0 * * *`):

1. **Fetch events** within the next 3 days that have a background template.
2. **Fetch active brands** from subscribed (non-FREE) users with a logo.
3. **For each brand × event pair:**
   - Render a branded 1080×1080 banner via Satori/Sharp (background + logo + brand color bar)
   - Generate a niche-aware caption via Google Gemini
   - Upload the image to the configured storage backend
   - Create a `GeneratedPost` record (status: `RENDERED`)
4. **Deliver via WhatsApp** — Each generated post is sent directly to the user's WhatsApp number (saved in Settings) via the WhatsApp Business Cloud API. The post image + AI caption are sent as a WhatsApp message. Post status is updated to `DELIVERED`.

   **Delivery modes (checked in order):**
   1. **WhatsApp Cloud API** — if `WHATSAPP_ACCESS_TOKEN` + `WHATSAPP_PHONE_NUMBER_ID` are set, posts are sent directly via the Meta API.
   2. **Delivery webhook** — if `DELIVERY_WEBHOOK_URL` is set (and WhatsApp API is not), payloads are POSTed to an external service.
   3. **Console (dev)** — if neither is configured, deliveries are logged to stdout.

   **Manual delivery:** You can also trigger delivery for a specific post via `POST /api/posts/:id/deliver` from the dashboard.

## 🎨 Design System

The project has a custom "ticket stub" aesthetic:
- **`TicketStub`** — cards styled like postal ticket stubs with dashed tear-lines and rotation
- **`Stamp`** — postage-stamp-style status badges (variants: `marigold`, `ember`, `sage`, `ink`)
- **`PostPreview`** — social post mockups with branded gradient backgrounds and festival icons

Colors: `paper` (cream), `ink` (dark navy), `marigold` (accent orange), `ember` (red), `sage` (green), `midnight` (dark blue).

## 📦 Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## ✅ Current Status

This project is **fully functional**. All pages are wired to real APIs, the database is seeded with 39 festival events, and the build passes with 32 routes.

### What's Working
- ✅ **Auth flow** — Register, Login, Logout, Forgot Password (email via webhook/console), Reset Password
- ✅ **Server-side auth guard** — Middleware protects `/dashboard/*` routes, redirects unauthenticated users
- ✅ **Dashboard** — Real stats (total/delivered/ready/pending posts), upcoming events count, recent posts
- ✅ **Brand Profile** — Create/edit/save via `/api/brand` (GET/PUT), logo URL, color picker
- ✅ **Post Library** — Fetches from `/api/posts/feed` (session-auth), filter by status, grid/list views, mark delivered
- ✅ **Deliveries** — Upcoming/past tabs, real data from feed API, mark delivered/skip/reuse actions
- ✅ **Clients** — Agency mode with add/search/filter/activate/deactivate via `/api/clients`
- ✅ **Settings** — Delivery time, timezone, WhatsApp number, backup email, formats, notification toggles — all saved via `/api/settings` (GET/PUT)
- ✅ **Festival Calendar** — 39 Indian festivals seeded (Diwali, Holi, Republic Day, etc.) via `prisma db seed`
- ✅ **Terms & Privacy pages** — Created at `/terms` and `/privacy`
- ✅ **Email sending** — Configurable via `EMAIL_WEBHOOK_URL` (console fallback in dev)
- ✅ **Dead social buttons removed** — Clean email/password auth only

### Still Optional (Not Blocking)
- Stripe/billing integration for paid tiers (subscription tiers exist in schema)
- OAuth social login (Google/GitHub) — removed to avoid dead UI

### WhatsApp Delivery — Setup Guide
1. Create a Meta Business account and register for WhatsApp Business API
2. Get your `WHATSAPP_ACCESS_TOKEN` and `WHATSAPP_PHONE_NUMBER_ID` from Meta Business Manager
3. Add them to `.env`:
   ```
   WHATSAPP_ACCESS_TOKEN="your-token"
   WHATSAPP_PHONE_NUMBER_ID="your-phone-number-id"
   ```
4. Users add their WhatsApp number in **Settings** (`/dashboard/settings`)
5. The daily cron automatically generates and sends posts to WhatsApp
6. You can also manually send a post via the **Deliver** button in the Posts page

## 📄 License

Proprietary — all rights reserved.

---

Built with Next.js, Prisma, Inngest, Satori, and Google Gemini.

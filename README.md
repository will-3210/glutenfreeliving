# GlutenFreeLiving

A full-stack gluten-free recipe and content website built with **Next.js 15**, **Payload CMS 3**, **Supabase Postgres**, and **Supabase Storage (S3-compatible)**, deployed to **Railway**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| CMS | Payload CMS 3 |
| Database | Supabase Postgres (via `@payloadcms/db-postgres`) |
| File Storage | Supabase Storage (S3-compatible, via `@payloadcms/storage-s3`) |
| Styling | Tailwind CSS 3 + custom CSS variables |
| Deployment | Railway |
| Language | TypeScript |

---

## Project Structure

```
src/
├── app/
│   ├── (frontend)/          # Public-facing site
│   │   ├── page.tsx         # Homepage
│   │   ├── layout.tsx       # Frontend shell (Header + Footer)
│   │   ├── recipes/         # Recipe listing + detail + category pages
│   │   ├── articles/        # Article listing + detail pages
│   │   ├── search/          # Search results
│   │   ├── authors/         # Author profiles
│   │   ├── tags/            # Tag browse pages
│   │   ├── about/
│   │   ├── contact/
│   │   ├── privacy-policy/
│   │   └── terms/
│   ├── (payload)/           # Payload CMS admin panel
│   │   └── admin/
│   ├── api/                 # API routes
│   │   ├── newsletter/      # POST — subscribe
│   │   ├── comments/        # GET + POST — comments
│   │   ├── search/          # GET — search
│   │   ├── views/           # POST — increment view count
│   │   └── health/          # GET — health check
│   ├── sitemap.ts
│   ├── robots.ts
│   └── manifest.ts
├── collections/             # Payload collections
│   ├── Users.ts
│   ├── Media.ts
│   ├── Recipes.ts
│   ├── Articles.ts
│   ├── Categories.ts
│   ├── Tags.ts
│   ├── Authors.ts
│   ├── Comments.ts
│   └── Newsletter.ts
├── globals/                 # Payload globals
│   ├── SiteSettings.ts
│   ├── Navigation.ts
│   └── Homepage.ts
├── components/
│   ├── layout/              # Header, Footer
│   ├── ui/                  # RecipeCard, ArticleCard, Pagination, etc.
│   ├── recipe/              # IngredientList, InstructionSteps, NutritionCard
│   └── admin/               # Payload admin Logo + Icon
└── lib/
    ├── payload.ts           # Payload client singleton
    ├── queries.ts           # All data-fetching helpers
    ├── supabase.ts          # Supabase client
    └── utils.ts             # cn(), formatDate(), formatTime(), etc.
scripts/
└── seed.ts                  # Seeds categories, tags, demo author + admin user
```

---

## Getting Started

### 1. Clone & install

```bash
cd /Users/williamblears/Documents/claudeprojects/glutenfreeliving
npm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
DATABASE_URI=postgresql://postgres:[password]@db.tdsqtmuqjxyehzyowjyx.supabase.co:5432/postgres
PAYLOAD_SECRET=some-long-random-secret-string

NEXT_PUBLIC_SUPABASE_URL=https://tdsqtmuqjxyehzyowjyx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...

S3_BUCKET=glutenfreeliving-media
S3_REGION=us-west-1
S3_ENDPOINT=https://tdsqtmuqjxyehzyowjyx.supabase.co/storage/v1/s3
S3_ACCESS_KEY_ID=...
S3_SECRET_ACCESS_KEY=...

NEXT_PUBLIC_SERVER_URL=http://localhost:3000
NEXT_PUBLIC_SITE_URL=https://glutenfreeliving.com
```

To get your Supabase S3 credentials:
1. Go to Supabase Dashboard → **Storage** → **S3 Connection**
2. Copy **Access Key ID** and **Secret Access Key**

### 3. Generate Payload types

```bash
npm run generate:types
```

This creates `src/payload-types.ts`. Commit it.

### 4. Seed the database

```bash
npm run seed
```

Creates:
- Recipe + article categories
- Common tags
- A demo author (Emma Clarke, RD)
- Admin user: `admin@glutenfreeliving.com` / `ChangeMe123!`

> ⚠️ **Change the admin password immediately after first login.**

### 5. Start development

```bash
npm run dev
```

- **Site:** http://localhost:3000
- **Admin:** http://localhost:3000/admin

---

## Supabase Setup

### Create the storage bucket

1. Go to **Storage** in your Supabase dashboard
2. Create a new bucket called `glutenfreeliving-media`
3. Set it to **Public** (so images are publicly accessible)
4. Add a policy allowing public reads:
   ```sql
   CREATE POLICY "Public read" ON storage.objects
   FOR SELECT USING (bucket_id = 'glutenfreeliving-media');
   ```

### Database

Payload will auto-migrate the schema on first run. No manual SQL needed.

---

## Deployment (Railway)

### Environment variables

Add all variables from `.env.example` to your Railway service environment.

### Build & start commands

These are set in `railway.toml`:
```toml
buildCommand = "npm run build"
startCommand = "npm run start"
```

### First deploy checklist

- [ ] Set all env vars in Railway dashboard
- [ ] Ensure Supabase bucket `glutenfreeliving-media` exists and is public
- [ ] Run `npm run seed` against production DB once
- [ ] Visit `/admin` → change admin password
- [ ] Verify `/api/health` returns `{ "status": "ok" }`

---

## Content Management

### Adding recipes

1. Go to `/admin` → **Recipes** → **Create New**
2. Fill in title, description, category, author, ingredients, instructions
3. Set status to **Published** and save

All recipes require at least:
- Title, description, featured image, category, author
- At least one ingredient section with items
- At least one instruction step

### Media

Upload images through the **Media** collection. Always fill in the **Alt Text** field. Images are automatically resized to `thumbnail`, `card`, `hero`, and `og` sizes via Sharp.

### Draft system

Both Recipes and Articles support **drafts** with autosave. Use the status toggle in the sidebar to publish.

---

## Key URLs

| URL | Description |
|---|---|
| `/` | Homepage |
| `/recipes` | Recipe index |
| `/recipes/[slug]` | Recipe detail |
| `/recipes/category/[slug]` | Category page |
| `/articles` | Article index |
| `/articles/[slug]` | Article detail |
| `/tags/[slug]` | Tag browse page |
| `/authors` | Author directory |
| `/authors/[slug]` | Author profile |
| `/search?q=...` | Search results |
| `/admin` | Payload CMS admin |
| `/api/health` | Health check |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Auto-generated robots |

---

## Scripts

```bash
npm run dev              # Development server
npm run build            # Production build
npm run start            # Start production server
npm run seed             # Seed DB with categories, tags, demo data
npm run generate:types   # Regenerate Payload TypeScript types
npm run lint             # ESLint
```

---

## Customisation

### Colours

All brand colours are CSS custom properties in `src/app/globals.css`. The primary green palette uses `--color-sage-*`, warm neutrals use `--color-warm-*` and `--color-earth-*`.

### Fonts

Three font families are loaded from Google Fonts:
- **Playfair Display** (`--font-display`) — headings
- **Source Serif 4** (`--font-body`) — long-form article body copy
- **DM Sans** (`--font-ui`) — UI labels, navigation, cards

### Navigation

Edit the `Navigation` global in the Payload admin (or update the hardcoded `NAV_LINKS` array in `src/components/layout/Header.tsx` for structural changes).

---

## Supabase Project Reference

- **Project ref:** `tdsqtmuqjxyehzyowjyx`
- **Region:** `us-west-1`
- **Postgres host:** `db.tdsqtmuqjxyehzyowjyx.supabase.co`
- **S3 endpoint:** `https://tdsqtmuqjxyehzyowjyx.supabase.co/storage/v1/s3`

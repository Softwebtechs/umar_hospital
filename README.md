# Umar Emergency Clinic — Website & Certificate Portal

Website for **Umar Emergency Clinic & Diagnostic Centre**, Jangaliya Mor, Janta Cinema Road
(opposite Raymond Showroom), Gopalganj, Bihar.

Built with Next.js 15 (App Router), Tailwind CSS v4, Drizzle ORM + SQLite/Turso.

---

## Running locally

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000

---

## What's in here

### 1. Public website (`/`)

Single-page marketing site: hero with poster carousel, doctor profiles (Dr. R. Alam and
Dr. R. N. Mishra), services grid, appointment form (sends to WhatsApp), contact cards and a
Google Map with directions. Fully responsive — tested at 375 px, 768 px and 1280 px.

### 2. Staff Certificate Portal (`/admin`)

Password-protected area where clinic staff issue **Medical Fitness Certificates** (the
overseas-employment format). Each certificate:

- is saved to the database with a short random ID,
- generates a **single-page A4 PDF** matching the clinic's letterhead,
- carries a **QR code** that opens a public verification page when scanned.

Pages:

| Route | Purpose |
| --- | --- |
| `/admin/login` | Staff password login |
| `/admin` | Dashboard — stat cards plus the 5 most recent certificates |
| `/admin/certificates` | Full log — search, filters and pagination (5 per page) |
| `/admin/certificates/new` | Form to issue a new certificate |
| `/admin/certificates/[id]` | QR code + download/print PDF + copy verification link |
| `/api/certificates/[id]/pdf` | Streams the generated PDF |

The log shows every issued certificate with its serial number, issue date, candidate,
passport, post/country, exam date, validity (Valid / expiring soon / Expired), examining
doctor and result. It can be searched by name, passport, country or certificate number and
filtered by Fit / Unfit / Expired. Results are paginated 5 rows per page; changing the
search or filter returns you to page 1.

### 3. Public verification page (`/verify/[id]`)

What the QR code opens. Shows FIT/UNFIT status, candidate details, passport details and a
summary of the medical and lab findings, so an employer or agency can confirm the certificate
is genuine. Not indexed by search engines.

---

## Configuration (`.env.local`)

```
DATABASE_URL=file:./local.db
STAFF_PASSWORD=...
SESSION_SECRET=...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

- **`STAFF_PASSWORD`** — the password for `/admin/login`. Change this before going live.
- **`SESSION_SECRET`** — signs the staff login cookie. Keep it secret; regenerate with
  `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
- **`NEXT_PUBLIC_BASE_URL`** — **must be set to the real domain before issuing certificates
  to the public.** The QR code embeds `<BASE_URL>/verify/<id>`, so certificates printed while
  this still says `localhost` will produce QR codes that nobody else can open.

`.env.local` and `local.db` are gitignored.

---

## Database

Schema lives in `src/db/schema.ts`. After changing it:

```bash
npm run db:push
```

Local development uses a SQLite file (`local.db`). For production, point `DATABASE_URL` at a
Turso database and set `DATABASE_AUTH_TOKEN`.

The database currently contains **twelve demo certificates** so the dashboard can be seen with
data in it. Wipe them before issuing real certificates:

```bash
node scripts/clear-certificates.mjs --yes
```

---

## Clinic details & the ISO badge

Clinic name, address, phone numbers, email and the certificate serial prefix all live in one
place: `src/lib/clinic.ts`. Change them there and every page plus the PDF updates.

That file also controls the **ISO badge** printed in the certificate header:

```ts
iso: {
  enabled: true,          // set to false to remove the badge entirely
  version: "9001:2015",
  registrationNo: "",     // optional, printed under the badge
}
```

> ⚠️ Only keep `enabled: true` if the clinic genuinely holds this certification. The
> certificate is used for overseas employment, so an unearned certification mark on it would
> be a false credential.

---

## Brand colours

Taken from the clinic logo and defined as tokens in `src/app/globals.css`:

| Colour | Hex | Used for |
| --- | --- | --- |
| Blue | `#4066c9` / `#2f56b5` | Header, primary buttons, section bars |
| Green | `#77ce49` / `#5cb832` | WhatsApp/booking actions, accents, FIT status |
| Red | `#fa3c30` / `#e5352a` | Emergency strip, call buttons, UNFIT status |

---

## Deploying

1. Push to a Git host and import into Vercel (or any Node host).
2. Set the environment variables above — especially `NEXT_PUBLIC_BASE_URL` to the live domain.
3. Point `DATABASE_URL` / `DATABASE_AUTH_TOKEN` at a Turso database (the local SQLite file
   will not persist on serverless hosts).

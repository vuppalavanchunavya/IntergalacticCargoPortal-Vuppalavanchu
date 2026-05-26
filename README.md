# IntergalacticCargoPortal-Vuppalavanchu

An evaluation full-stack application with JWT authentication, role-based access control, and manifest-driven cargo processing.

## Tech stack

- Frontend: React + Vite + TailwindCSS
- Backend: Node.js + Express
- Database: SQLite (via Prisma)
- ORM: Prisma
- Authentication: JWT
- File upload: Multer

## Repository structure

- `client/` – React frontend (http://localhost:5173)
- `server/` – Express API (http://localhost:5000)

## Prerequisites

- Node.js 18+
- npm

## Setup

### 1) Server (backend)

```bash
cd server
npm install
cp .env.example .env
```

Run Prisma migrations:

```bash
npx prisma migrate dev
npx prisma generate
```

Start the backend:

```bash
npm run dev
```

The server listens on `PORT` (default: `5000`).

### 2) Client (frontend)

```bash
cd client
npm install
npm run dev
```

The frontend runs at **http://localhost:5173** — open this URL in your browser (not port 5000).

## Environment variables

`server/.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="change-me-to-a-secure-secret"
PORT=5000
```

- `DATABASE_URL` — SQLite file path (no separate DB install needed)
- `JWT_SECRET` — any long random string for signing tokens
- `PORT` — backend port (default 5000)

## Prisma schema / migrations

The schema lives in: `server/prisma/schema.prisma`.

To apply migrations locally:

```bash
cd server
npx prisma migrate dev
npx prisma generate
```

## API endpoints

| Method | Path | Auth | Role |
|--------|------|------|------|
| POST | `/signup` | No | Auto-provisions role |
| POST | `/login` | No | Returns JWT + user |
| GET | `/api/cargo` | JWT | ADMIN + STANDARD |
| POST | `/api/upload` | JWT | ADMIN only |

### Signup

`POST /signup`

Creates a user and automatically provisions role based on email domain:

- If email ends exactly with `@nebula-corp.com` (case-insensitive, whitespace trimmed) → `ADMIN`
- Otherwise → `STANDARD`
- Users **cannot** send `role` in the request body

### Login

`POST /login`

Returns:

- `token` (JWT)
- `user` object including `role`

### Get cargo

`GET /api/cargo`

Protected by JWT. Accessible by both `ADMIN` and `STANDARD`.

### Upload manifest

`POST /api/upload`

Protected by JWT. Accessible by `ADMIN` only.

If `STANDARD` attempts upload, the API returns **403** with the exact message:

`Clearance level inadequate.`

Upload response shape:

```json
{
  "inserted": 10,
  "skipped": 2,
  "reasons": [
    { "cargoCode": "CRG-002", "reason": "prime_weight" },
    { "cargoCode": "CRG-005", "reason": "prime_weight" }
  ]
}
```

## Sample requests

### Admin signup payload (Task 1 submission)

```json
{
  "name": "Admin",
  "email": "ops@nebula-corp.com",
  "password": "secret12"
}
```

```bash
curl -X POST http://localhost:5000/signup \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Admin\",\"email\":\"ops@nebula-corp.com\",\"password\":\"secret12\"}"
```

### Login payload

```json
{
  "email": "ops@nebula-corp.com",
  "password": "secret12"
}
```

```bash
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"ops@nebula-corp.com\",\"password\":\"secret12\"}"
```

### Sample upload request (admin)

```bash
curl -X POST http://localhost:5000/api/upload \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
  -F "manifest=@manifest.txt"
```

### Malicious STANDARD upload attempt (Task 2 submission — expect 403)

```bash
curl -X POST http://localhost:5000/api/upload \
  -H "Authorization: Bearer DUMMY_STANDARD_USER_TOKEN" \
  -F "manifest=@manifest.txt"
```

Expected response:

```json
{ "message": "Clearance level inadequate." }
```

## Manifest processing rules (backend)

- Input line format: `[YYYY-MM-DD] || CRG-XXX :: <weight> >> <destination>`
- If destination contains `Sector-7` → `processedWeight = originalWeight * 1.45`
- `processedWeight` is rounded to the nearest whole number
- If the final rounded weight is prime → record is skipped (not saved)
- Duplicate `cargoCode` values are skipped
- Malformed rows are skipped; valid rows continue processing
- Only `.txt` files allowed; empty files rejected

Sample manifest files:

- `server/sample-data/manifest.txt` — full manifest with extra demo rows
- `server/sample-data/manifest-new-only.txt` — new cargo codes only (for re-upload testing)

## Assessment checklist (PDF cross-check)

### Task 1 — Auth & DB
- [x] `/signup` and `/login` with JWT + bcrypt
- [x] User + Cargo Prisma models
- [x] No role selection on signup; auto-provision `@nebula-corp.com` → ADMIN
- [x] Signup validations (email, password min 6, unique email)

### Task 2 — Upload engine
- [x] `POST /api/upload` (ADMIN only)
- [x] `GET /api/cargo` (ADMIN + STANDARD)
- [x] 403 exact message: `Clearance level inadequate.`
- [x] Sector-7 × 1.45, round, prime skip, duplicate skip

### Task 3 — Frontend dashboard
- [x] Login / Signup pages
- [x] Role-based dashboard routing
- [x] Admin: File Upload button + cargo table (KG)
- [x] Standard: table only, no upload in DOM (LBS)
- [x] Sort heaviest → lightest; Earth pinned to bottom

## Demo accounts

| Role | Email | Password |
|------|--------|----------|
| ADMIN | `ops@nebula-corp.com` | `secret12` |
| STANDARD | `user@gmail.com` | `secret12` |

Create these via the Sign up page if they do not exist yet.

## Screenshots

- [Screenshot placeholder] Task 1 - Vuppalavanchu - Auth Ready
- [Screenshot placeholder] Task 2 - Vuppalavanchu - Error (403 STANDARD upload)
- [Screenshot placeholder] Task 3 - Vuppalavanchu - Admin dashboard (upload + KG)
- [Screenshot placeholder] Task 3 - Vuppalavanchu - Standard dashboard (LBS + Earth pinned)

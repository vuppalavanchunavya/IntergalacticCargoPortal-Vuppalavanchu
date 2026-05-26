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

- `client/` – React frontend
- `server/` – Express API + Prisma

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

The frontend listens on the default Vite port.

## Environment variables

`server/.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="change-me-to-a-secure-secret"
PORT=5000
```

## Prisma schema / migrations

The schema lives in: `server/prisma/schema.prisma`.

To apply migrations locally:

```bash
cd server
npx prisma migrate dev
npx prisma generate
```

## API endpoints

### Signup

`POST /signup`

Creates a user and automatically provisions role based on email domain:

- If email ends exactly with `@nebula-corp.com` (case-insensitive, whitespace trimmed) → `ADMIN`
- Otherwise → `STANDARD`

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

If `STANDARD` attempts upload, the API returns `403` with the exact message:

`Clearance level inadequate.`

## Sample requests

### Admin signup payload

```json
{
  "name": "Admin",
  "email": "ops@nebula-corp.com",
  "password": "secret12"
}
```

### Login payload

```json
{
  "email": "ops@nebula-corp.com",
  "password": "secret12"
}
```

### Sample upload request (admin)

Assuming you have a valid JWT token in `TOKEN`:

```bash
curl -X POST http://localhost:5000/api/upload \
  -H "Authorization: Bearer $TOKEN" \
  -F "manifest=@manifest.txt"
```

## Manifest processing rules (backend)

- Input line format: `[YYYY-MM-DD] || CRG-XXX :: <weight> >> <destination>`
- If destination contains `Sector-7` → `processedWeight = originalWeight * 1.45`
- `processedWeight` is rounded to the nearest whole number
- If the final rounded weight is prime → record is skipped (not saved)
- Duplicate `cargoCode` values are skipped

## Screenshots

- [Screenshot placeholder] Task-1: Admin/Standard signup and database schema
- [Screenshot placeholder] Task-2: Upload as Admin and show prime filtering + duplicate handling
- [Screenshot placeholder] Task-3: Admin dashboard (upload button + KG)
- [Screenshot placeholder] Task-3: Standard dashboard (no upload button in DOM + LBS conversion + Earth pinned last)


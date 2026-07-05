# AgriConnect Modern

Production-oriented modernization scaffold for the AgriConnect platform.

## What was implemented

- Next.js App Router + TypeScript architecture
- Tailwind CSS + dark/light mode support
- Reusable component baseline (`src/components`)
- Prisma ORM + PostgreSQL schema with:
  - role-based users
  - normalized crop/listing/offer models
  - audit logs
  - AI interaction logs
  - index strategy
- Secure API route structure:
  - `POST /api/auth/login`
  - `POST /api/auth/register`
  - `GET/POST /api/listings`
  - `POST /api/ai/summary`
  - `GET /api/health`
- JWT-based cookie auth utility
- Middleware protection for dashboard and listing APIs
- Docker and docker-compose for deployment bootstrap
- GitHub Actions CI for build validation

## Folder Structure

```txt
modern-app/
  prisma/
    schema.prisma
  src/
    app/
      api/
        ai/summary/route.ts
        auth/login/route.ts
        auth/register/route.ts
        health/route.ts
        listings/route.ts
      dashboard/page.tsx
      login/page.tsx
      globals.css
      layout.tsx
      page.tsx
    components/
      site-header.tsx
      theme-toggle.tsx
    lib/
      ai.ts
      auth.ts
      db.ts
    middleware.ts
  .github/workflows/ci.yml
  Dockerfile
  docker-compose.yml
  package.json
```

## Run Locally

1. Copy `.env.example` to `.env.local`.
2. Start PostgreSQL (Docker compose or managed DB).
3. Install dependencies:
   - `npm install`
4. Generate Prisma client:
   - `npm run prisma:generate`
5. Run migrations:
   - `npm run prisma:migrate`
6. Start app:
   - `npm run dev`

## Migration Strategy From Legacy App

1. Keep legacy app active while modern app is validated.
2. Migrate authentication and user tables first.
3. Migrate listing and offer workflows with parity tests.
4. Move dashboards role-by-role.
5. Enable AI endpoints after base workflows stabilize.
6. Cut traffic to modern app after UAT sign-off.

## Security and Scalability Notes

- Do not store secrets in source code.
- Restrict CORS to approved domains in production.
- Add rate limiting and request tracing middleware.
- Introduce background workers for heavy AI tasks.
- Extend audit logging for compliance-sensitive actions.
"# cvproject" 

# ClinicFlow Architecture

ClinicFlow is a local-first healthcare booking platform built as a monorepo with three applications:

- `apps/api`: Express, TypeScript, Prisma, PostgreSQL, JWT auth, RBAC, and validation.
- `apps/web-dashboard`: Next.js dashboard for admins and doctors.
- `apps/mobile-app`: Flutter patient app with JWT storage and API-backed booking flows.

## Request Flow

1. A patient registers or logs in from the Flutter app.
2. The API returns a JWT containing the user id and role.
3. The app stores the token locally and sends it as `Authorization: Bearer <token>`.
4. Protected API middleware verifies the token and applies role checks.
5. Appointment services enforce ownership rules and booking conflicts.
6. Admin and doctor users log in through the Next.js dashboard and use the same API.

## Security Model

- Passwords are hashed with `bcryptjs`.
- JWTs expire after seven days.
- Patients can only manage their own appointments and profile.
- Doctors can only manage appointments assigned to their doctor profile.
- Admins can manage doctors, patients, appointments, analytics, and clinic settings.

## Deployment Targets

- API: Render, Railway, or Fly.io.
- Web dashboard: Vercel.
- PostgreSQL: Supabase, Neon, Railway, or a managed PostgreSQL host.
- Mobile: local Flutter builds for iOS and Android.

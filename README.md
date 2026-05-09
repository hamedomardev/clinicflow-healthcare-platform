# ClinicFlow — Mobile and Web Healthcare Booking Platform

## Overview

ClinicFlow is a full-stack healthcare booking and clinic management platform built as a production-style portfolio monorepo. It includes a patient Flutter app, an admin/doctor Next.js dashboard, and a secure Express API backed by PostgreSQL and Prisma.

## Problem

Small and growing clinics often manage bookings, provider schedules, and patient communication across scattered spreadsheets, messages, and phone calls. That creates duplicated work, missed slots, and weak visibility for clinic operators.

## Solution

ClinicFlow centralizes the booking lifecycle. Patients can browse doctors and request appointments from mobile, while admins and doctors can manage doctors, patients, appointments, clinic settings, and analytics from the web dashboard.

## Main Features

- Patient registration and login with JWT authentication.
- Doctor browsing, doctor details, appointment booking, cancellation, and appointment history.
- Admin/doctor dashboard login with protected routes.
- Doctor management, patient management, appointment status workflows, settings, and analytics.
- Role-based access control for `PATIENT`, `DOCTOR`, and `ADMIN`.
- Appointment slot protection so cancelled bookings free availability.

## Tech Stack

- Backend: Node.js, Express.js, TypeScript, Prisma ORM, PostgreSQL, JWT, bcryptjs, Zod.
- Web dashboard: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui-style components, Recharts.
- Mobile app: Flutter, Dart, Provider, shared_preferences, HTTP service layer.
- Local infrastructure: Docker Compose PostgreSQL.

## Monorepo Structure

```text
apps/
  api/
  web-dashboard/
  mobile-app/
docs/
docker-compose.yml
README.md
```

## Architecture

The Flutter app and Next.js dashboard both communicate with the Express API. The API validates input with Zod, authenticates JWTs, applies role-based middleware, and uses Prisma services for PostgreSQL persistence. More detail is available in `docs/architecture.md`.

## Database Models

Core Prisma models are `User`, `Doctor`, `Patient`, `Appointment`, and `ClinicSetting`, with `Role` and `AppointmentStatus` enums. Full notes are in `docs/database-schema.md`.

## API Endpoints

Endpoint documentation is available in `docs/api-endpoints.md`. The local base URL is:

```text
http://localhost:4000/api
```

## Screenshots Placeholders

- `docs/screenshots/dashboard.png`
- `docs/screenshots/doctors.png`
- `docs/screenshots/mobile-home.png`
- `docs/screenshots/mobile-booking.png`

## Local Setup

Install Node.js, npm, Docker, and Flutter. Then start PostgreSQL:

```bash
docker compose up -d
```

## Environment Variables

Backend:

```bash
cd apps/api
cp .env.example .env
```

Web dashboard:

```bash
cd apps/web-dashboard
cp .env.example .env.local
```

No paid API keys are required.

## Docker PostgreSQL Setup

The root `docker-compose.yml` starts PostgreSQL with:

- Database: `clinicflow`
- Username: `postgres`
- Password: `postgres`
- Port: `5432`

## Prisma Migration and Seed

```bash
cd apps/api
npm install
npx prisma migrate dev --name init
npx prisma db seed
```

## How to Run Backend

```bash
cd apps/api
npm install
npm run dev
```

The API runs on `http://localhost:4000`.

## How to Run Web Dashboard

```bash
cd apps/web-dashboard
npm install
npm run dev
```

The dashboard runs on `http://localhost:3000`.

## How to Run Flutter Mobile App

```bash
cd apps/mobile-app
flutter pub get
flutter run
```

For Android emulator networking, run with:

```bash
flutter run --dart-define API_URL=http://10.0.2.2:4000/api
```

## Demo Accounts

Admin:

```text
email: admin@clinicflow.com
password: password123
```

Doctor:

```text
email: doctor1@clinicflow.com
password: password123
```

Patient:

```text
email: patient1@clinicflow.com
password: password123
```

## Future Improvements

- Calendar availability editor for doctors.
- Email reminders through a self-hosted or free transactional setup.
- Advanced appointment rescheduling.
- Audit logs for clinic operations.
- More detailed mobile profile editing.

## Developer Info

Hamed Omar  
Full-Stack & Mobile Product Engineer  
Cairo, Egypt  
Email: omarhamedbadr1244@gmail.com

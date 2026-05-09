# ClinicFlow Database Schema

The database uses PostgreSQL with Prisma ORM.

## Models

### User

Stores authentication and role identity. A user can have one doctor profile or one patient profile.

Fields: `id`, `name`, `email`, `passwordHash`, `role`, `phone`, `createdAt`, `updatedAt`.

### Doctor

Stores provider profile data.

Fields: `id`, `userId`, `specialty`, `bio`, `experienceYears`, `consultationFee`, `location`, `availableFrom`, `availableTo`, `isActive`, `createdAt`, `updatedAt`.

### Patient

Stores patient profile data.

Fields: `id`, `userId`, `dateOfBirth`, `gender`, `address`, `createdAt`, `updatedAt`.

### Appointment

Connects doctors and patients with a date, time, status, reason, and notes.

Fields: `id`, `doctorId`, `patientId`, `date`, `time`, `status`, `reason`, `notes`, `createdAt`, `updatedAt`.

The service layer blocks non-cancelled appointments from sharing the same doctor, date, and time. Cancelled appointments free the slot.

### ClinicSetting

Stores clinic profile and opening hours.

Fields: `id`, `clinicName`, `address`, `phone`, `email`, `openingTime`, `closingTime`, `createdAt`, `updatedAt`.

## Enums

`Role`: `PATIENT`, `DOCTOR`, `ADMIN`

`AppointmentStatus`: `PENDING`, `CONFIRMED`, `CANCELLED`, `COMPLETED`

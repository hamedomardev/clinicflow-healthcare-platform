# ClinicFlow API Endpoints

Base URL: `http://localhost:4000/api`

## Auth

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | Public | Register a patient account |
| POST | `/auth/login` | Public | Login and receive a JWT |
| GET | `/auth/me` | Authenticated | Return current user |
| POST | `/auth/logout` | Authenticated | Client-side logout acknowledgement |

## Doctors

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/doctors` | Public | List active doctors |
| GET | `/doctors/:id` | Public | Get doctor details |
| POST | `/doctors` | Admin | Create doctor user and profile |
| PATCH | `/doctors/:id` | Admin, owning doctor | Update doctor profile |
| DELETE | `/doctors/:id` | Admin | Deactivate doctor |

## Patients

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/patients` | Admin, doctor | List patients |
| GET | `/patients/:id` | Admin, doctor, owning patient | Get patient details |
| PATCH | `/patients/:id` | Admin, owning patient | Update patient details |

## Appointments

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/appointments` | Authenticated | List appointments scoped by role |
| GET | `/appointments/my` | Authenticated | List current user's appointments |
| GET | `/appointments/:id` | Authenticated | Get appointment details if permitted |
| POST | `/appointments` | Patient | Book appointment |
| PATCH | `/appointments/:id/status` | Admin, owning doctor | Confirm, cancel, or complete |
| DELETE | `/appointments/:id` | Admin, owning doctor, owning patient | Cancel appointment |

## Analytics and Settings

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/analytics/dashboard` | Admin, doctor | Dashboard totals and chart data |
| GET | `/settings` | Admin, doctor | Get clinic settings |
| PATCH | `/settings` | Admin | Update clinic settings |

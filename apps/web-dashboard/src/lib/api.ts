import { clearSession, getSession, Session } from "./auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

type ApiOptions = RequestInit & {
  token?: string;
};

export type Doctor = {
  id: string;
  specialty: string;
  bio: string;
  experienceYears: number;
  consultationFee: number;
  location: string;
  availableFrom: string;
  availableTo: string;
  isActive: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
};

export type Patient = {
  id: string;
  dateOfBirth?: string | null;
  gender?: string | null;
  address?: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string | null;
  };
};

export type AppointmentStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";

export type Appointment = {
  id: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  reason?: string | null;
  notes?: string | null;
  doctor: Doctor;
  patient: Patient;
};

export type ClinicSettings = {
  id: string;
  clinicName: string;
  address: string;
  phone: string;
  email: string;
  openingTime: string;
  closingTime: string;
};

export async function apiFetch<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const session = getSession();
  const token = options.token ?? session?.token;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers
    }
  });

  if (response.status === 401) {
    clearSession();
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data as T;
}

export const loginRequest = (email: string, password: string) =>
  apiFetch<Session>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password })
  });

export const fetchMe = () => apiFetch<{ user: Session["user"] }>("/auth/me");

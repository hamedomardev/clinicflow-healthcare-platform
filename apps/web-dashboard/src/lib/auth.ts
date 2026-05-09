export type Role = "PATIENT" | "DOCTOR" | "ADMIN";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  doctorProfile?: { id: string } | null;
  patientProfile?: { id: string } | null;
};

export type Session = {
  token: string;
  user: SessionUser;
};

const STORAGE_KEY = "clinicflow_session";

export const saveSession = (session: Session) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
};

export const getSession = (): Session | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const rawSession = localStorage.getItem(STORAGE_KEY);
  if (!rawSession) {
    return null;
  }

  try {
    return JSON.parse(rawSession) as Session;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
};

export const clearSession = () => {
  localStorage.removeItem(STORAGE_KEY);
};

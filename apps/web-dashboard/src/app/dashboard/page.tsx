"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, CalendarClock, CalendarX, CheckCircle2, Clock, Stethoscope, Users } from "lucide-react";
import { AppointmentsChart } from "@/components/dashboard/appointments-chart";
import { RecentAppointmentsTable } from "@/components/dashboard/recent-appointments-table";
import { StatCard } from "@/components/dashboard/stat-card";
import { apiFetch, Appointment } from "@/lib/api";

type Analytics = {
  totals: {
    doctors: number;
    patients: number;
    appointments: number;
    pending: number;
    confirmed: number;
    cancelled: number;
    completed: number;
  };
  appointmentsByStatus: { status: string; count: number }[];
  recentAppointments: Appointment[];
};

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch<Analytics>("/analytics/dashboard")
      .then(setAnalytics)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load dashboard"));
  }, []);

  if (error) {
    return <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p>;
  }

  if (!analytics) {
    return <div className="h-40 rounded-lg bg-white" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Clinic performance and appointment activity.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Doctors" value={analytics.totals.doctors} icon={Stethoscope} />
        <StatCard label="Patients" value={analytics.totals.patients} icon={Users} />
        <StatCard label="Appointments" value={analytics.totals.appointments} icon={CalendarClock} />
        <StatCard label="Pending" value={analytics.totals.pending} icon={Clock} />
        <StatCard label="Confirmed" value={analytics.totals.confirmed} icon={CalendarCheck} />
        <StatCard label="Cancelled" value={analytics.totals.cancelled} icon={CalendarX} />
        <StatCard label="Completed" value={analytics.totals.completed} icon={CheckCircle2} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <AppointmentsChart data={analytics.appointmentsByStatus} />
        <RecentAppointmentsTable appointments={analytics.recentAppointments} />
      </div>
    </div>
  );
}

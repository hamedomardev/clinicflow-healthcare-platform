"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { TableWrap, tableClassName, tdClassName, thClassName } from "@/components/ui/table";
import { apiFetch, Appointment, AppointmentStatus } from "@/lib/api";
import { formatDate } from "@/lib/utils";

const statuses: AppointmentStatus[] = ["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  const loadAppointments = () => {
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (date) params.set("date", `${date}T00:00:00.000Z`);

    apiFetch<{ appointments: Appointment[] }>(`/appointments${params.toString() ? `?${params}` : ""}`)
      .then((data) => setAppointments(data.appointments))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load appointments"));
  };

  useEffect(loadAppointments, [status, date]);

  const updateStatus = async (id: string, nextStatus: AppointmentStatus) => {
    await apiFetch(`/appointments/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status: nextStatus })
    });
    loadAppointments();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
        <p className="mt-1 text-sm text-muted-foreground">Confirm, cancel, and complete bookings.</p>
      </div>
      {error ? <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <Card>
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <CardTitle>Appointment queue</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All statuses</option>
              {statuses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
            <div className="relative">
              <CalendarDays className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {appointments.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">No appointments found.</p>
          ) : (
            <TableWrap>
              <table className={tableClassName}>
                <thead>
                  <tr>
                    <th className={thClassName}>Patient</th>
                    <th className={thClassName}>Doctor</th>
                    <th className={thClassName}>Date</th>
                    <th className={thClassName}>Time</th>
                    <th className={thClassName}>Status</th>
                    <th className={thClassName}>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {appointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className={tdClassName}>
                        <p className="font-semibold">{appointment.patient.user.name}</p>
                        <p className="text-xs text-muted-foreground">{appointment.reason || "General consultation"}</p>
                      </td>
                      <td className={tdClassName}>{appointment.doctor.user.name}</td>
                      <td className={tdClassName}>{formatDate(appointment.date)}</td>
                      <td className={tdClassName}>{appointment.time}</td>
                      <td className={tdClassName}>
                        <Badge>{appointment.status}</Badge>
                      </td>
                      <td className={tdClassName}>
                        <div className="flex flex-wrap gap-2">
                          <Button variant="secondary" onClick={() => updateStatus(appointment.id, "CONFIRMED")}>
                            Confirm
                          </Button>
                          <Button variant="secondary" onClick={() => updateStatus(appointment.id, "COMPLETED")}>
                            Complete
                          </Button>
                          <Button variant="danger" onClick={() => updateStatus(appointment.id, "CANCELLED")}>
                            Cancel
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

import { Appointment } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TableWrap, tableClassName, tdClassName, thClassName } from "@/components/ui/table";

export function RecentAppointmentsTable({ appointments }: { appointments: Appointment[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent appointments</CardTitle>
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
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {appointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td className={tdClassName}>{appointment.patient.user.name}</td>
                    <td className={tdClassName}>{appointment.doctor.user.name}</td>
                    <td className={tdClassName}>{formatDate(appointment.date)}</td>
                    <td className={tdClassName}>{appointment.time}</td>
                    <td className={tdClassName}>
                      <Badge>{appointment.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </CardContent>
    </Card>
  );
}

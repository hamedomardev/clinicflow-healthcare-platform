"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { TableWrap, tableClassName, tdClassName, thClassName } from "@/components/ui/table";
import { apiFetch, Patient } from "@/lib/api";
import { formatDate } from "@/lib/utils";

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch<{ patients: Patient[] }>("/patients")
      .then((data) => setPatients(data.patients))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load patients"));
  }, []);

  const filteredPatients = patients.filter((patient) =>
    `${patient.user.name} ${patient.user.email} ${patient.gender ?? ""} ${patient.address ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Patients</h1>
        <p className="mt-1 text-sm text-muted-foreground">Patient records linked to clinic appointments.</p>
      </div>
      {error ? <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <Card>
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <CardTitle>Patient list</CardTitle>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search patients" value={search} onChange={(event) => setSearch(event.target.value)} />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredPatients.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">No patients found.</p>
          ) : (
            <TableWrap>
              <table className={tableClassName}>
                <thead>
                  <tr>
                    <th className={thClassName}>Patient</th>
                    <th className={thClassName}>Gender</th>
                    <th className={thClassName}>Date of birth</th>
                    <th className={thClassName}>Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredPatients.map((patient) => (
                    <tr key={patient.id}>
                      <td className={tdClassName}>
                        <p className="font-semibold">{patient.user.name}</p>
                        <p className="text-xs text-muted-foreground">{patient.user.email}</p>
                      </td>
                      <td className={tdClassName}>{patient.gender || "Not set"}</td>
                      <td className={tdClassName}>{patient.dateOfBirth ? formatDate(patient.dateOfBirth) : "Not set"}</td>
                      <td className={tdClassName}>{patient.address || "Not set"}</td>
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

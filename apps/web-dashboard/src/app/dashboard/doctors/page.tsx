"use client";

import { useEffect, useMemo, useState } from "react";
import { Pencil, Search, Trash2 } from "lucide-react";
import { DoctorForm } from "@/components/forms/doctor-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { TableWrap, tableClassName, tdClassName, thClassName } from "@/components/ui/table";
import { apiFetch, Doctor } from "@/lib/api";
import { getSession } from "@/lib/auth";
import { formatCurrency } from "@/lib/utils";

export default function DoctorsPage() {
  const role = getSession()?.user.role;
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [error, setError] = useState("");

  const loadDoctors = () => {
    apiFetch<{ doctors: Doctor[] }>("/doctors")
      .then((data) => setDoctors(data.doctors))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load doctors"));
  };

  useEffect(loadDoctors, []);

  const specialties = useMemo(
    () => Array.from(new Set(doctors.map((doctor) => doctor.specialty))).sort(),
    [doctors]
  );

  const filteredDoctors = doctors.filter((doctor) => {
    const text = `${doctor.user.name} ${doctor.user.email} ${doctor.specialty} ${doctor.location}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (!specialty || doctor.specialty === specialty);
  });

  const addDoctor = async (values: Record<string, string>) => {
    await apiFetch("/doctors", {
      method: "POST",
      body: JSON.stringify({
        ...values,
        password: "password123",
        experienceYears: Number(values.experienceYears),
        consultationFee: Number(values.consultationFee)
      })
    });
    loadDoctors();
  };

  const deactivateDoctor = async (id: string) => {
    await apiFetch(`/doctors/${id}`, { method: "DELETE" });
    loadDoctors();
  };

  if (role !== "ADMIN") {
    return <p className="rounded-md bg-amber-50 p-4 text-sm text-amber-800">Admin access required.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Doctors</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage provider profiles and availability.</p>
      </div>
      {error ? <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <Card>
        <CardHeader>
          <CardTitle>Add doctor</CardTitle>
        </CardHeader>
        <CardContent>
          <DoctorForm onSubmit={addDoctor} />
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <CardTitle>Doctor directory</CardTitle>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search doctors" value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
            <Select value={specialty} onChange={(event) => setSpecialty(event.target.value)}>
              <option value="">All specialties</option>
              {specialties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredDoctors.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">No doctors found.</p>
          ) : (
            <TableWrap>
              <table className={tableClassName}>
                <thead>
                  <tr>
                    <th className={thClassName}>Doctor</th>
                    <th className={thClassName}>Specialty</th>
                    <th className={thClassName}>Location</th>
                    <th className={thClassName}>Fee</th>
                    <th className={thClassName}>Hours</th>
                    <th className={thClassName}>Status</th>
                    <th className={thClassName}>Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredDoctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td className={tdClassName}>
                        <p className="font-semibold">{doctor.user.name}</p>
                        <p className="text-xs text-muted-foreground">{doctor.user.email}</p>
                      </td>
                      <td className={tdClassName}>{doctor.specialty}</td>
                      <td className={tdClassName}>{doctor.location}</td>
                      <td className={tdClassName}>{formatCurrency(doctor.consultationFee)}</td>
                      <td className={tdClassName}>
                        {doctor.availableFrom} - {doctor.availableTo}
                      </td>
                      <td className={tdClassName}>
                        <Badge>{doctor.isActive ? "Active" : "Inactive"}</Badge>
                      </td>
                      <td className={tdClassName}>
                        <div className="flex gap-2">
                          <Button variant="secondary" title="Edit doctor">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="danger" title="Deactivate doctor" onClick={() => deactivateDoctor(doctor.id)}>
                            <Trash2 className="h-4 w-4" />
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

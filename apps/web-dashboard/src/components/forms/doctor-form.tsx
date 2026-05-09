"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

type DoctorFormValues = {
  name: string;
  email: string;
  specialty: string;
  bio: string;
  experienceYears: string;
  consultationFee: string;
  location: string;
  availableFrom: string;
  availableTo: string;
};

const initialValues: DoctorFormValues = {
  name: "",
  email: "",
  specialty: "",
  bio: "",
  experienceYears: "1",
  consultationFee: "500",
  location: "",
  availableFrom: "09:00",
  availableTo: "17:00"
};

export function DoctorForm({ onSubmit }: { onSubmit: (values: DoctorFormValues) => Promise<void> }) {
  const [values, setValues] = useState(initialValues);
  const [isSaving, setIsSaving] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    await onSubmit(values);
    setValues(initialValues);
    setIsSaving(false);
  };

  return (
    <form onSubmit={submit} className="grid gap-3 md:grid-cols-2">
      <Input
        placeholder="Doctor name"
        value={values.name}
        onChange={(event) => setValues({ ...values, name: event.target.value })}
        required
      />
      <Input
        type="email"
        placeholder="Email"
        value={values.email}
        onChange={(event) => setValues({ ...values, email: event.target.value })}
        required
      />
      <Input
        placeholder="Specialty"
        value={values.specialty}
        onChange={(event) => setValues({ ...values, specialty: event.target.value })}
        required
      />
      <Input
        placeholder="Location"
        value={values.location}
        onChange={(event) => setValues({ ...values, location: event.target.value })}
        required
      />
      <Input
        type="number"
        placeholder="Experience years"
        value={values.experienceYears}
        onChange={(event) => setValues({ ...values, experienceYears: event.target.value })}
        required
      />
      <Input
        type="number"
        placeholder="Consultation fee"
        value={values.consultationFee}
        onChange={(event) => setValues({ ...values, consultationFee: event.target.value })}
        required
      />
      <Input
        type="time"
        value={values.availableFrom}
        onChange={(event) => setValues({ ...values, availableFrom: event.target.value })}
        required
      />
      <Input
        type="time"
        value={values.availableTo}
        onChange={(event) => setValues({ ...values, availableTo: event.target.value })}
        required
      />
      <Textarea
        className="md:col-span-2"
        placeholder="Professional bio"
        value={values.bio}
        onChange={(event) => setValues({ ...values, bio: event.target.value })}
        required
      />
      <div className="md:col-span-2">
        <Button disabled={isSaving} type="submit">
          {isSaving ? "Saving..." : "Add doctor"}
        </Button>
      </div>
    </form>
  );
}

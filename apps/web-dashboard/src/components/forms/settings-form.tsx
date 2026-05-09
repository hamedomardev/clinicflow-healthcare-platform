"use client";

import { FormEvent, useEffect, useState } from "react";
import { ClinicSettings } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SettingsForm({
  settings,
  onSubmit
}: {
  settings: ClinicSettings;
  onSubmit: (values: ClinicSettings) => Promise<void>;
}) {
  const [values, setValues] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setValues(settings);
  }, [settings]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    await onSubmit(values);
    setIsSaving(false);
  };

  return (
    <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
      <Input
        value={values.clinicName}
        onChange={(event) => setValues({ ...values, clinicName: event.target.value })}
        required
      />
      <Input
        value={values.email}
        type="email"
        onChange={(event) => setValues({ ...values, email: event.target.value })}
        required
      />
      <Input
        value={values.address}
        onChange={(event) => setValues({ ...values, address: event.target.value })}
        required
      />
      <Input
        value={values.phone}
        onChange={(event) => setValues({ ...values, phone: event.target.value })}
        required
      />
      <Input
        value={values.openingTime}
        type="time"
        onChange={(event) => setValues({ ...values, openingTime: event.target.value })}
        required
      />
      <Input
        value={values.closingTime}
        type="time"
        onChange={(event) => setValues({ ...values, closingTime: event.target.value })}
        required
      />
      <div className="md:col-span-2">
        <Button disabled={isSaving} type="submit">
          {isSaving ? "Saving..." : "Save settings"}
        </Button>
      </div>
    </form>
  );
}

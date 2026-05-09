"use client";

import { useEffect, useState } from "react";
import { SettingsForm } from "@/components/forms/settings-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { apiFetch, ClinicSettings } from "@/lib/api";
import { getSession } from "@/lib/auth";

export default function SettingsPage() {
  const role = getSession()?.user.role;
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    apiFetch<{ settings: ClinicSettings }>("/settings")
      .then((data) => setSettings(data.settings))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load settings"));
  }, []);

  const saveSettings = async (values: ClinicSettings) => {
    setMessage("");
    const data = await apiFetch<{ settings: ClinicSettings }>("/settings", {
      method: "PATCH",
      body: JSON.stringify(values)
    });
    setSettings(data.settings);
    setMessage("Settings saved.");
  };

  if (role !== "ADMIN") {
    return <p className="rounded-md bg-amber-50 p-4 text-sm text-amber-800">Admin access required.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Clinic profile and operating hours.</p>
      </div>
      {error ? <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      {message ? <p className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-800">{message}</p> : null}
      <Card>
        <CardHeader>
          <CardTitle>Clinic settings</CardTitle>
        </CardHeader>
        <CardContent>
          {settings ? <SettingsForm settings={settings} onSubmit={saveSettings} /> : <div className="h-40 rounded-md bg-muted" />}
        </CardContent>
      </Card>
    </div>
  );
}

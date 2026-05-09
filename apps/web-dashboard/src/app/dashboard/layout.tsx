"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { fetchMe } from "@/lib/api";
import { getSession, saveSession, SessionUser } from "@/lib/auth";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
      return;
    }

    fetchMe()
      .then(({ user: freshUser }) => {
        if (freshUser.role === "PATIENT") {
          router.replace("/login");
          return;
        }
        saveSession({ token: session.token, user: freshUser });
        setUser(freshUser);
      })
      .catch(() => router.replace("/login"))
      .finally(() => setIsChecking(false));
  }, [router]);

  if (isChecking || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role={user.role} />
      <div className="lg:pl-64">
        <Topbar user={user} />
        <main className="mx-auto w-full max-w-7xl px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}

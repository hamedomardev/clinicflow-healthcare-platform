"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, LayoutDashboard, Settings, Stethoscope, Users } from "lucide-react";
import { Role } from "@/lib/auth";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
  roles: Role[];
};

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["ADMIN", "DOCTOR"] },
  { href: "/dashboard/doctors", label: "Doctors", icon: Stethoscope, roles: ["ADMIN"] },
  { href: "/dashboard/patients", label: "Patients", icon: Users, roles: ["ADMIN", "DOCTOR"] },
  { href: "/dashboard/appointments", label: "Appointments", icon: CalendarDays, roles: ["ADMIN", "DOCTOR"] },
  { href: "/dashboard/settings", label: "Settings", icon: Settings, roles: ["ADMIN"] }
];

export function Sidebar({ role }: { role: Role }) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-border bg-white lg:block">
      <div className="flex h-16 items-center border-b border-border px-6">
        <div>
          <p className="text-lg font-bold text-foreground">ClinicFlow</p>
          <p className="text-xs font-medium text-muted-foreground">Care operations</p>
        </div>
      </div>
      <nav className="space-y-1 px-3 py-4">
        {navItems
          .filter((item) => item.roles.includes(role))
          .map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-semibold transition",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
      </nav>
    </aside>
  );
}

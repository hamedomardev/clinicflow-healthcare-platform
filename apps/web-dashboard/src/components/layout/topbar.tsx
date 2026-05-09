"use client";

import { LogOut, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { clearSession, SessionUser } from "@/lib/auth";

export function Topbar({ user }: { user: SessionUser }) {
  const router = useRouter();

  const logout = () => {
    clearSession();
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-white/95 px-4 backdrop-blur lg:px-8">
      <div className="flex items-center gap-3">
        <Menu className="h-5 w-5 text-muted-foreground lg:hidden" />
        <div>
          <p className="text-sm font-semibold text-foreground">{user.name}</p>
          <p className="text-xs text-muted-foreground">{user.role}</p>
        </div>
      </div>
      <Button variant="ghost" onClick={logout} title="Log out">
        <LogOut className="h-4 w-4" />
        <span className="hidden sm:inline">Logout</span>
      </Button>
    </header>
  );
}

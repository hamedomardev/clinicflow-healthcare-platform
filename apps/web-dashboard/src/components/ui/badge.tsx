import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const statusClasses: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800",
  CONFIRMED: "bg-emerald-100 text-emerald-800",
  CANCELLED: "bg-red-100 text-red-800",
  COMPLETED: "bg-sky-100 text-sky-800",
  Active: "bg-emerald-100 text-emerald-800",
  Inactive: "bg-slate-100 text-slate-700"
};

export const Badge = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
      typeof children === "string" ? statusClasses[children] : "bg-muted text-muted-foreground",
      className
    )}
    {...props}
  >
    {children}
  </span>
);

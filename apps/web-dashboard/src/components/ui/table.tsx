import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const TableWrap = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("overflow-x-auto", className)} {...props} />
);

export const tableClassName = "min-w-full divide-y divide-border text-sm";
export const thClassName = "px-4 py-3 text-left text-xs font-semibold uppercase text-muted-foreground";
export const tdClassName = "px-4 py-3 align-middle text-foreground";

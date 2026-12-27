"use client";

import type { ReactNode } from "react";
import { usePathname } from "@/i18n/navigation";

export function RouteGlobalCTA({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/login" || pathname === "/register" || pathname === "/forget-password") return null;
  return children;
}

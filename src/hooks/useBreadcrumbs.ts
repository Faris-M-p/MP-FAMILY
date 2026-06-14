"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";

export const useBreadcrumbs = () => {
  const pathname = usePathname();
  return useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    if (!segments.length) return [{ label: "Dashboard", href: "/dashboard" }];
    return segments.map((segment, index) => ({
      label: segment.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase()),
      href: `/${segments.slice(0, index + 1).join("/")}`,
    }));
  }, [pathname]);
};

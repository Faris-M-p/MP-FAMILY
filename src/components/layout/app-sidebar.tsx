"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChartNoAxesCombined,
  GalleryVerticalEnd,
  GitBranchPlus,
  Home,
  Search,
  Settings,
  Timeline,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/family-tree", label: "Family Tree", icon: GitBranchPlus },
  { href: "/members", label: "Members", icon: Users },
  { href: "/relationship-finder", label: "Relationship Finder", icon: Search },
  { href: "/timeline", label: "Timeline", icon: Timeline },
  { href: "/gallery", label: "Gallery", icon: GalleryVerticalEnd },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r border-slate-200 bg-white p-4 md:block dark:border-slate-800 dark:bg-slate-950">
      <div className="mb-6 flex items-center gap-2 px-2">
        <div className="rounded-lg bg-blue-600 p-2 text-white">
          <ChartNoAxesCombined className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold">Family Tree</p>
          <p className="text-xs text-slate-500">Management System</p>
        </div>
      </div>
      <nav className="space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

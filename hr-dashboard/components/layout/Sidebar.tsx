"use client";

import Link from "next/link";
import { navItems, bottomNavItems } from "@/lib/mock-data";
import { Briefcase } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-[260px] flex-col bg-sidebar text-white shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
          <Briefcase className="h-5 w-5 text-white" />
        </div>
        <span className="font-heading text-xl font-bold tracking-tight">
          HRPro
        </span>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-2">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    item.active
                      ? "bg-primary text-white"
                      : "text-indigo-300 hover:bg-sidebar-hover hover:text-white"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Navigation */}
      <div className="border-t border-indigo-800 px-3 py-3">
        <ul className="space-y-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-indigo-300 transition-colors duration-150 hover:bg-sidebar-hover hover:text-white"
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

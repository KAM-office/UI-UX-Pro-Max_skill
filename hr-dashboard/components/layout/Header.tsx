"use client";

import { Search, Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-card-border bg-card px-6 shrink-0">
      {/* Page Title */}
      <h1 className="font-heading text-xl font-semibold text-text-primary">
        Dashboard
      </h1>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search..."
            className="h-10 w-64 rounded-lg border border-card-border bg-background pl-10 pr-4 text-sm text-text-primary placeholder:text-text-secondary outline-none transition-colors duration-150 focus:border-primary focus:ring-2 focus:ring-primary-100"
          />
        </div>

        {/* Notification Bell */}
        <button
          className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-card-border bg-card text-text-secondary transition-colors duration-150 hover:bg-background hover:text-text-primary cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
            AT
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-text-primary font-heading">
              Alex Turner
            </p>
            <p className="text-xs text-text-secondary">HR Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}

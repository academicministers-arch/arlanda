"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, ExternalLink, LogOut, Menu, Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/feedback", label: "Feedback" },
  { href: "/admin/summaries", label: "AI summaries" },
  { href: "/admin/forms", label: "Forms" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/announcements", label: "Announcements" },
  { href: "/admin/support", label: "Support chats" },
  { href: "/admin/team", label: "Team", ownerOnly: true },
  { href: "/admin/settings", label: "Settings" },
];

/** Emblem on a light chip with the admin label. Also used on the sign-in page. */
export function AdminBrand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="rounded-xl bg-white p-1.5 shadow-soft ring-1 ring-sand-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Arlanda Tours and Travel" width={213} height={268} className={compact ? "h-9 w-auto object-contain" : "h-10 w-auto object-contain"} />
      </span>
    </span>
  );
}

const circle = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-forest-800 shadow-sm ring-1 ring-sand-200 transition hover:bg-sand-50";

export function AdminShell({ user, unreviewed, logout, children }: { user: { name: string; role: string }; unreviewed: number; logout: () => Promise<void>; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const items = NAV.filter((n) => !n.ownerOnly || user.role === "owner");
  const initial = user.name.trim().charAt(0).toUpperCase() || "A";
  const pills = (
    <>
      {items.map((n) => {
        const on = n.exact ? path === n.href : path.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined}
            className={cn("rounded-full px-4 py-2 text-sm font-semibold transition", on ? "bg-forest-800 text-white shadow-sm" : "bg-white text-forest-800 ring-1 ring-sand-200 hover:bg-sand-100")}>
            {n.label}
          </Link>
        );
      })}
    </>
  );
  return (
    <div className="admin-ui min-h-dvh bg-sand-50">
      <header className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <div className="flex items-start gap-4">
          <Link href="/admin" aria-label="Admin overview" className="shrink-0"><AdminBrand compact /></Link>
          <nav aria-label="Admin" className="hidden flex-1 flex-wrap items-center gap-2 pt-0.5 lg:flex">{pills}</nav>
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <Link href="/admin/feedback?status=unreviewed" className={cn(circle, "relative")} aria-label={unreviewed ? `${unreviewed} unreviewed feedback` : "No unreviewed feedback"}>
              <Bell className="h-4 w-4" aria-hidden />
              {unreviewed > 0 && <span className="absolute -right-1 -top-1 grid min-w-5 place-items-center rounded-full bg-clay-500 px-1 text-[10px] font-bold leading-5 text-white">{unreviewed > 99 ? "99+" : unreviewed}</span>}
            </Link>
            <a href="/" target="_blank" rel="noopener noreferrer" className={cn(circle, "hidden sm:grid")} aria-label="View website" title="View website"><ExternalLink className="h-4 w-4" aria-hidden /></a>
            <Link href="/admin/settings" className={cn(circle, "hidden sm:grid")} aria-label="Settings" title="Settings"><Settings className="h-4 w-4" aria-hidden /></Link>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-clay-100 text-sm font-bold text-clay-800 ring-1 ring-clay-200" title={`${user.name} (${user.role})`} aria-label={`Signed in as ${user.name}, ${user.role}`}>{initial}</span>
            <form action={logout}><button className={circle} aria-label="Sign out" title="Sign out"><LogOut className="h-4 w-4" aria-hidden /></button></form>
            <button onClick={() => setOpen(!open)} className={cn(circle, "lg:hidden")} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="admin-menu">{open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}</button>
          </div>
        </div>
        {open && <nav id="admin-menu" aria-label="Admin menu" className="mt-4 flex flex-wrap gap-2 lg:hidden">{pills}</nav>}
      </header>
      <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
    </div>
  );
}

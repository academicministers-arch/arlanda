"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BarChart3, FileText, Images, LayoutDashboard, Megaphone, Menu, MessageSquare, MessagesSquare, Settings, Users, X, LogOut, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/feedback", label: "Personal Information", icon: MessageSquare, badge: true },
  { href: "/admin/summaries", label: "AI summaries", icon: BarChart3 },
  { href: "/admin/forms", label: "Form builder", icon: FileText },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/support", label: "Support chats", icon: MessagesSquare },
  { href: "/admin/team", label: "Team", icon: Users, ownerOnly: true },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

/** The emblem sits on a light chip because the logo artwork has dark lettering. */
export function AdminBrand() {
  return (
    <span className="flex items-center gap-3">
      <span className="rounded-xl bg-[#faf6f1] p-1.5 shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Arlanda Tours and Travel" width={213} height={268} className="h-10 w-auto object-contain" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base font-semibold text-white">Arlanda</span>
        <span className="block text-[10px] font-semibold uppercase tracking-[.22em] text-clay-300">Admin</span>
      </span>
    </span>
  );
}

export function AdminShell({ user, unreviewed, logout, children }: { user: { name: string; role: string }; unreviewed: number; logout: () => Promise<void>; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const items = NAV.filter((n) => !n.ownerOnly || user.role === "owner");
  const initial = user.name.trim().charAt(0).toUpperCase() || "A";
  const nav = (
    <nav aria-label="Admin" className="flex-1 space-y-2 overflow-y-auto px-4 pb-4">
      {items.map((n) => {
        const on = n.exact ? path === n.href : path.startsWith(n.href);
        return (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined}
            className={cn("flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
              on ? "bg-gradient-to-r from-clay-300 to-clay-400 text-forest-900 shadow-[0_10px_24px_-10px_rgba(233,180,60,.7)]" : "bg-white/[.04] text-ink-soft hover:bg-white/[.09]")}>
            <n.icon className="h-4 w-4" aria-hidden />{n.label}
            {n.badge && unreviewed > 0 && <span className={cn("ml-auto rounded-full px-2 py-0.5 text-xs font-semibold", on ? "bg-forest-900/15 text-forest-900" : "bg-clay-100 text-clay-800")} aria-label={`${unreviewed} unreviewed`}>{unreviewed}</span>}
          </Link>
        );
      })}
    </nav>
  );
  const who = (
    <span className="flex items-center gap-2.5 rounded-full bg-white/[.05] py-1 pl-1 pr-4">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-clay-300 to-clay-500 text-sm font-bold text-forest-900" aria-hidden>{initial}</span>
      <span className="leading-tight"><span className="block max-w-[10rem] truncate text-sm font-medium">{user.name}</span><span className="block text-[11px] capitalize text-ink-mute">{user.role}</span></span>
    </span>
  );
  return (
    <div className="admin-dark min-h-dvh bg-[#241a15] lg:bg-gradient-to-br lg:from-clay-700 lg:via-clay-500 lg:to-clay-300 lg:p-5">
      <div className="min-h-dvh bg-[#2a1e18] lg:grid lg:min-h-[calc(100dvh-2.5rem)] lg:grid-cols-[16.5rem_1fr] lg:rounded-[1.75rem] lg:shadow-2xl">
        <aside className="sticky top-5 hidden h-[calc(100dvh-2.5rem)] flex-col rounded-l-[1.75rem] border-r border-white/5 bg-black/20 lg:flex">
          <div className="p-5"><AdminBrand /></div>
          <p className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Menu</p>
          {nav}
        </aside>
        <div className="min-w-0">
          <div className="hidden items-center justify-between gap-4 px-8 pt-6 lg:flex">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Guest personal information dashboard</p>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
              {who}
              <form action={logout}><button className="btn-outline btn-sm"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
            </div>
          </div>
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-[#241a15]/95 px-4 py-2 backdrop-blur lg:hidden">
            <AdminBrand />
            <button onClick={() => setOpen(true)} className="rounded-lg p-2" aria-label="Open menu" aria-expanded={open}><Menu /></button>
          </header>
          {open && (
            <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
              <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
              <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-[#241a15] shadow-2xl">
                <div className="flex items-center justify-between p-4"><AdminBrand /><button onClick={() => setOpen(false)} className="rounded-lg p-2" aria-label="Close menu"><X /></button></div>
                {nav}
                <div className="space-y-2 border-t border-white/5 p-4">
                  {who}
                  <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm w-full"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
                  <form action={logout}><button className="btn-outline btn-sm w-full"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
                </div>
              </div>
            </div>
          )}
          <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}          <p className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Menu</p>
          {nav}
        </aside>
        <div className="min-w-0">
          <div className="hidden items-center justify-between gap-4 px-8 pt-6 lg:flex">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Guest personal information dashboard</p>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
              {who}
              <form action={logout}><button className="btn-outline btn-sm"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
            </div>
          </div>
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-[#241a15]/95 px-4 py-2 backdrop-blur lg:hidden">
            <AdminBrand />
            <button onClick={() => setOpen(true)} className="rounded-lg p-2" aria-label="Open menu" aria-expanded={open}><Menu /></button>
          </header>
          {open && (
            <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
              <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
              <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-[#241a15] shadow-2xl">
                <div className="flex items-center justify-between p-4"><AdminBrand /><button onClick={() => setOpen(false)} className="rounded-lg p-2" aria-label="Close menu"><X /></button></div>
                {nav}
                <div className="space-y-2 border-t border-white/5 p-4">
                  {who}
                  <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm w-full"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
                  <form action={logout}><button className="btn-outline btn-sm w-full"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
                </div>
              </div>
            </div>
          )}
          <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}          <p className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Menu</p>
          {nav}
        </aside>
        <div className="min-w-0">
          <div className="hidden items-center justify-between gap-4 px-8 pt-6 lg:flex">
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-ink-mute">Guest feedback dashboard</p>
            <div className="flex items-center gap-3">
              <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
              {who}
              <form action={logout}><button className="btn-outline btn-sm"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
            </div>
          </div>
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-[#241a15]/95 px-4 py-2 backdrop-blur lg:hidden">
            <AdminBrand />
            <button onClick={() => setOpen(true)} className="rounded-lg p-2" aria-label="Open menu" aria-expanded={open}><Menu /></button>
          </header>
          {open && (
            <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin menu">
              <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
              <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-[#241a15] shadow-2xl">
                <div className="flex items-center justify-between p-4"><AdminBrand /><button onClick={() => setOpen(false)} className="rounded-lg p-2" aria-label="Close menu"><X /></button></div>
                {nav}
                <div className="space-y-2 border-t border-white/5 p-4">
                  {who}
                  <a href="/" target="_blank" rel="noopener noreferrer" className="btn-outline btn-sm w-full"><ExternalLink className="h-3.5 w-3.5" /> View website</a>
                  <form action={logout}><button className="btn-outline btn-sm w-full"><LogOut className="h-3.5 w-3.5" /> Sign out</button></form>
                </div>
              </div>
            </div>
          )}
          <main id="main" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

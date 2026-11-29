"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
const links = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
];
export function Navbar() {
  const [open, setOpen] = useState(false); const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));
  const cls = (href: string) => `text-sm font-medium transition hover:text-forest-700 ${active(href) ? "text-forest-700 underline decoration-clay-400 decoration-2 underline-offset-8" : "text-ink-soft"}`;
  return <header className="sticky top-0 z-40 border-b border-sand-200 bg-white/95 backdrop-blur">
    <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
      <Link href="/" aria-label="Arlanda Tours and Travel home"><Logo className="h-12 w-auto" /></Link>
      <ul className="hidden items-center gap-7 lg:flex">{links.map(l => <li key={l.href}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined} className={cls(l.href)}>{l.label}</Link></li>)}<li><Link href="/feedback" className="btn-primary">Send feedback</Link></li></ul>
      <button className="rounded-lg p-2 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <div id="mobile-menu" className="border-t border-sand-200 bg-white px-4 pb-4 lg:hidden"><ul className="flex flex-col py-2">{links.map(l => <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="block rounded-lg px-2 py-3 text-base font-medium text-ink-soft">{l.label}</Link></li>)}</ul><Link href="/feedback" onClick={() => setOpen(false)} className="btn-primary w-full">Send feedback</Link></div>}
  </header>;
}

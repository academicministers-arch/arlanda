import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { Logo } from "./Logo";
export function Footer() {
  return <footer className="bg-forest-900 text-sand-200"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
    <div><div className="inline-block rounded-xl bg-white p-3"><Logo className="h-14 w-auto" /></div><p className="mt-4 max-w-sm text-sm leading-6 text-sand-300">Tailor-made African safari holidays and gorilla tours across Uganda, Rwanda and Kenya. Thank you for travelling with us.</p></div>
    <nav aria-label="Footer" className="text-sm"><p className="font-semibold text-white">Explore</p><ul className="mt-3 space-y-2 text-sand-300"><li><Link className="hover:text-white" href="/feedback">Send feedback</Link></li><li><Link className="hover:text-white" href="/contact">Contact</Link></li><li><a className="hover:text-white" href={CONTACT.website} target="_blank" rel="noopener noreferrer">arlandatoursandtravel.com</a></li></ul></nav>
    <address className="space-y-3 text-sm not-italic text-sand-300"><p className="font-semibold text-white">Get in touch</p><p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-clay-300" />{CONTACT.postal}</p><p className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-clay-300" /><a className="hover:text-white" href={CONTACT.telUrl}>{CONTACT.whatsappInternational}</a></p><p className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-clay-300" /><a className="break-all hover:text-white" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p></address>
  </div><div className="border-t border-white/10 py-4 text-center text-xs text-sand-300/80">© {new Date().getFullYear()} Arlanda Tours and Travel Ltd · <em>Excitement Guaranteed!</em> · <Link href="/privacy" className="underline">Privacy</Link></div></footer>;
}
import Link from "next/link";
import { CONTACT } from "@/lib/contact";
import { Logo } from "./Logo";
export function Footer() {
  return <footer className="border-t-4 border-clay-400 bg-forest-900 text-sand-200"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1.2fr]">
    <div><div className="inline-block rounded-xl bg-white p-3"><Logo className="h-14 w-auto" /></div><p className="mt-4 max-w-sm text-sm leading-6 text-sand-300">Tailor-made African safari holidays and gorilla tours across Uganda, Rwanda and Kenya. Thank you for travelling with us.</p></div>
    <nav aria-label="Footer" className="text-sm"><p className="font-semibold text-white">Explore</p><ul className="mt-3 space-y-2 text-sand-300"><li><Link className="hover:text-white" href="/personal-information">Personal information</Link></li><li><Link className="hover:text-white" href="/contact">Contact</Link></li><li><a className="hover:text-white" href={CONTACT.website} target="_blank" rel="noopener noreferrer">arlandatoursandtravel.com</a></li></ul></nav>
    <address className="space-y-3 text-sm not-italic text-sand-300"><p className="font-semibold text-white">Get in touch</p><p><span className="block text-[11px] uppercase tracking-[.16em] text-clay-300">Address</span>{CONTACT.postal}</p><p><span className="block text-[11px] uppercase tracking-[.16em] text-clay-300">Phone / WhatsApp</span><a className="hover:text-white" href={CONTACT.telUrl}>{CONTACT.whatsappInternational}</a></p><p><span className="block text-[11px] uppercase tracking-[.16em] text-clay-300">Email</span><a className="break-all hover:text-white" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p></address>
  </div><div className="border-t border-white/10 py-4 text-center text-xs text-sand-300/80">© {new Date().getFullYear()} Arlanda Tours and Travel Ltd · <em>Excitement Guaranteed!</em> · <Link href="/privacy" className="underline">Privacy</Link></div></footer>;
}

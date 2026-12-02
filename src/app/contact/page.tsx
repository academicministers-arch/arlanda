import { Globe, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { IMG } from "@/lib/media";
import { SiteShell, PageHeader } from "@/components/site/SiteShell";
import { GmailIcon, WhatsAppIcon } from "@/components/site/ContactIcons";
export const metadata = { title: "Contact" };
const card = "card flex items-center gap-3 p-4 transition sm:gap-4 sm:p-5 hover:border-forest-300 hover:shadow-md";
const tile = "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest-700 text-white";
export default function Contact() {
  return <SiteShell backdrop={IMG.giraffe}>
    <PageHeader eyebrow="Contact Arlanda" title="We would love to hear from you" intro="Questions about your personal information or your safari? Our Kampala team is happy to help." onPhoto />
    <section className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent("Hello Arlanda Tours and Travel, I would like to ask about my personal information.")}`} target="_blank" rel="noopener noreferrer" className={card}>
          <WhatsAppIcon />
          <span><strong className="block">WhatsApp</strong><span className="text-sm text-ink-mute">{CONTACT.whatsappInternational}</span><span className="sr-only"> (opens in a new tab)</span></span>
        </a>
        <a href={CONTACT.telUrl} className={card}>
          <span className={tile}><Phone className="h-6 w-6" aria-hidden /></span>
          <span><strong className="block">Phone</strong><span className="text-sm text-ink-mute">{CONTACT.secondPhone}</span></span>
        </a>
        <a href={`mailto:${CONTACT.email}`} className={card}>
          <GmailIcon />
          <span className="min-w-0"><strong className="block">Email</strong><span className="break-all text-[13px] text-ink-mute sm:text-sm">{CONTACT.email}</span></span>
        </a>
        <address className={`${card} not-italic hover:shadow-soft`}>
          <span className={tile}><MapPin className="h-6 w-6" aria-hidden /></span>
          <span><strong className="block">Arlanda Tours and Travel Ltd</strong><span className="text-sm text-ink-mute">{CONTACT.postal}</span></span>
        </address>
        <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className={`${card} sm:col-span-2`}>
          <span className={tile}><Globe className="h-6 w-6" aria-hidden /></span>
          <span><strong className="block">Website</strong><span className="text-sm text-ink-mute">arlandatoursandtravel.com</span><span className="sr-only"> (opens in a new tab)</span></span>
        </a>
      </div>
    </section>
  </SiteShell>;
}

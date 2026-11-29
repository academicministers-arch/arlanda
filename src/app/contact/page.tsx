import { Mail, MapPin, MessageCircle, Globe } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { IMG } from "@/lib/media";
import { SiteShell, PageHeader } from "@/components/site/SiteShell";
export const metadata = { title: "Contact" };
const card = "card flex items-center gap-4 p-5 transition hover:border-forest-300";
export default function Contact() {
  return <SiteShell>
    <PageHeader eyebrow="Contact Arlanda" title="We would love to hear from you" intro="Questions about your feedback or your safari? Our Kampala team is happy to help." image={IMG.waterhole} />
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <a href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent("Hello Arlanda Tours and Travel, I would like to ask about my safari feedback.")}`} target="_blank" rel="noopener noreferrer" className={card}><MessageCircle className="h-7 w-7 text-forest-700" /><span><strong className="block">WhatsApp / Telephone</strong><span className="text-sm text-ink-mute">{CONTACT.whatsappInternational}</span></span></a>
        <a href={`mailto:${CONTACT.email}`} className={card}><Mail className="h-7 w-7 text-forest-700" /><span className="min-w-0"><strong className="block">Email</strong><span className="break-all text-sm text-ink-mute">{CONTACT.email}</span></span></a>
        <a href={CONTACT.website} target="_blank" rel="noopener noreferrer" className={card}><Globe className="h-7 w-7 text-forest-700" /><span><strong className="block">Website</strong><span className="text-sm text-ink-mute">arlandatoursandtravel.com</span></span></a>
        <address className={`${card} not-italic`}><MapPin className="h-7 w-7 shrink-0 text-forest-700" /><span><strong className="block">Arlanda Tours and Travel Ltd</strong><span className="text-sm text-ink-mute">{CONTACT.postal}</span></span></address>
      </div>
    </section>
  </SiteShell>;
}

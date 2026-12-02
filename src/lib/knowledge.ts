import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db/client";
import { settings } from "@/lib/db/schema";
import { CONTACT } from "@/lib/contact";

/**
 * Verified facts the support assistant may use. Only information published by
 * Arlanda Tours and Travel belongs here. The admin can edit this in Settings.
 */
export const DEFAULT_KNOWLEDGE = `ABOUT
Arlanda Tours and Travel Ltd is a Kampala-based safari company ("Excitement Guaranteed!") with over ten years of experience in independent, tailor-made wilderness, cultural and wildlife safaris. It offers private trips and small-group safaris across Uganda, Rwanda and Kenya, Activities offered: mountain gorilla trekking, chimpanzee trekking, golden monkey tracking, chimpanzee habituation experience, wildlife game drives (with boat launches), mountain climbing, birding safaris, sport fishing and white water rafting, plus cultural encounters.

THE PERSONAL INFORMATION FORM
Guests fill in the Safari Guest Personal Information Form on this website and it is sent to the Arlanda admin team. The form covers personal details, safari information, travel preferences, room and food preferences, health and mobility needs (optional, they may choose to discuss privately), an emergency contact, special occasions, and photo and communication preferences. Only the full name and email are required; everything else is optional. Every submission is read by the team. Never quote prices, permit fees, deposits or cancellation terms.

CONTACT
Phone and WhatsApp: ${CONTACT.whatsappInternational} (WhatsApp link: ${CONTACT.whatsappUrl}).
Email: ${CONTACT.email}
Location: ${CONTACT.location}
Postal address: ${CONTACT.postal}
Website: ${CONTACT.website}

SUPPORT
For anything urgent, guests can call ${CONTACT.whatsappInternational}. For other questions they can WhatsApp the same number or email ${CONTACT.email}.`;

export async function getKnowledge() {
  const [row] = await db.select().from(settings).where(eq(settings.key, "ai_knowledge")).limit(1);
  return row?.value?.trim() || DEFAULT_KNOWLEDGE;
}

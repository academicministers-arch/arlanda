import type { QDef } from "@/lib/forms/types";

/** Bump when the starter form changes; databases still on the untouched earlier starter form are upgraded automatically. */
export const SEED_FORMS_VERSION = 5;

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const opts = (...labels: string[]) => labels.map((label) => ({ value: slug(label), label }));
const base = { required: false, category: null, isOverall: false } as const;
const short = (key: string, label: string, x: Partial<QDef> = {}): QDef => ({ key, type: "short_text", label, ...base, config: {}, ...x });
const long = (key: string, label: string, x: Partial<QDef> = {}): QDef => ({ key, type: "long_text", label, ...base, config: {}, ...x });
const date = (key: string, label: string, x: Partial<QDef> = {}): QDef => ({ key, type: "date", label, ...base, config: {}, ...x });
const one = (key: string, label: string, options: string[], x: Partial<QDef> = {}): QDef => ({ key, type: "single_choice", label, ...base, config: { options: opts(...options) }, ...x });
const many = (key: string, label: string, options: string[], x: Partial<QDef> = {}): QDef => ({ key, type: "multiple_choice", label, ...base, config: { options: opts(...options) }, ...x });
/** First question of a page: starts a new page and names the section. */
const sec = (q: QDef, section: string): QDef => ({ ...q, config: { ...q.config, newPage: true, section } });

/**
 * Arlanda Tours and Travel Ltd — the supplied "Safari Guest Information & Personalisation Form", used as the guest personal information form.
 * Questions, options and section order follow the supplied Word form. Section 10 (guest
 * confirmation) is the final step of the web form and is not a stored question.
 */
export const GUEST_FORM = {
  title: "Safari Guest Personal Information Form",
  intro: "Thank you for travelling with Arlanda Tours and Travel. Kindly complete the form below to share your personal information with our team. The information you provide will be used to personalise your safari experience, look after our guests and improve our service.",
  questions: [
    // SECTION 1
    sec(short("g_full_name", "Full Name", { required: true }), "Section 1: Personal information"),
    short("g_preferred_name", "Preferred Name"),
    short("g_nationality", "Nationality"),
    short("g_residence", "Country of Residence"),
    date("g_dob", "Date of Birth"),
    short("g_gender", "Gender (optional)"),
    short("g_email", "Email Address", { required: true }),
    short("g_phone", "Telephone / WhatsApp Number", { description: "Include the country code, e.g. +256 700 000 000." }),
    short("g_languages", "Preferred Language(s)"),
    // SECTION 2
    sec(short("g_arrival", "Date / Flight No. / Time of Arrival"), "Section 2: Safari information"),
    date("g_start", "Safari Start Date"),
    date("g_end", "Safari End Date"),
    short("g_departure", "Date / Flight No. / Time of Departure"),
    many("g_safari_type", "Safari Type", ["Wildlife Safari", "Gorilla Tracking", "Chimpanzee Tracking", "Birding Safari", "Cultural Experience", "Honeymoon", "Family Safari", "Adventure Safari", "Other"]),
    short("g_safari_type_other", "Other safari type (please specify)"),
    short("g_booking_ref", "Booking Reference (if available)"),
    // SECTION 3
    sec(many("g_excited", "What are you most excited about on this safari?", ["Seeing the Big Five", "Gorilla or chimpanzee encounters", "Photography", "Bird watching", "Culture and local communities", "Nature walks and hiking", "Relaxation and scenery", "Learning about Uganda", "Other"]), "Section 3: Travel preferences"),
    short("g_excited_other", "Other (please specify)"),
    one("g_pace", "What type of safari experience do you prefer?", ["Relaxed and leisurely", "Balanced between activities and relaxation", "Active and adventurous"]),
    one("g_drive_time", "Preferred Game Drive Time", ["Early morning", "Afternoon", "Both morning and afternoon"]),
    long("g_interests", "Do you have any special interests or activities you would like us to include?"),
    // SECTION 4
    sec(one("g_room", "Room Preference", ["Single room", "Double room", "Twin room", "Family room", "Other"]), "Section 4: Accommodation & comfort"),
    short("g_room_other", "Other room preference (please specify)"),
    one("g_bed", "Bed Preference", ["Double bed", "Twin beds", "No preference"]),
    long("g_comfort", "Do you have any special comfort requirements?"),
    // SECTION 5
    sec(many("g_diet", "Do you have any dietary requirements?", ["No special requirements", "Vegetarian", "Vegan", "Halal", "Gluten-free", "Lactose-free", "Other"]), "Section 5: Food & dietary requirements"),
    short("g_diet_other", "Other dietary requirement (please specify)"),
    long("g_allergies", "Do you have any food allergies or foods you cannot eat?"),
    long("g_food_enjoy", "Any food or drinks you particularly enjoy?"),
    // SECTION 6
    sec(one("g_condition", "Do you have any condition or requirement that may affect your safari activities?", ["No", "Yes", "Prefer to discuss privately"], { description: "To help us make appropriate arrangements for your comfort and safety, kindly share only the information relevant to your safari." }), "Section 6: Health, mobility & safety"),
    long("g_condition_details", "If yes, please briefly explain any assistance or arrangements you may need"),
    one("g_mobility", "Do you have any mobility or walking difficulties?", ["No", "Yes", "Prefer to discuss privately"]),
    many("g_assist", "Do you require assistance with:", ["Walking or hiking", "Getting in and out of the safari vehicle", "Carrying luggage", "Special seating arrangements", "Other"]),
    short("g_assist_other", "Other assistance (please specify)"),
    long("g_avoid", "Are there any activities you would prefer to avoid?"),
    // SECTION 7
    sec(short("g_em_name", "Full Name"), "Section 7: Emergency contact"),
    short("g_em_relationship", "Relationship"),
    short("g_em_phone", "Telephone Number"),
    short("g_em_country", "Country"),
    // SECTION 8
    sec(many("g_occasion", "Are you celebrating anything during your safari?", ["Birthday", "Honeymoon", "Anniversary", "Graduation", "Family reunion", "Other", "No special occasion"]), "Section 8: Special occasions & personal touches"),
    short("g_occasion_other", "Other occasion (please specify)"),
    date("g_occasion_date", "Date of Celebration (if applicable)"),
    one("g_surprise", "Would you like us to arrange a special surprise?", ["Yes", "No", "Please contact me to discuss"]),
    long("g_extra", "Is there anything else you would like us to know to make your safari extra special?"),
    // SECTION 9
    sec(one("g_photo", "Would you be comfortable with Arlanda Tours and Travel taking photographs or videos of you during the safari for our company memories or promotional use?", ["Yes, for company promotional use", "Yes, for personal safari memories only", "No, thank you"]), "Section 9: Photo & communication preferences"),
    many("g_comm", "Preferred Communication Method", ["WhatsApp", "Email", "Telephone"]),
  ] satisfies QDef[],
};

export const STARTER_FORMS = { accommodation: GUEST_FORM, restaurant: GUEST_FORM };    // SECTION 7
    sec(short("g_em_name", "Full Name"), "Section 7: Emergency contact"),
    short("g_em_relationship", "Relationship"),
    short("g_em_phone", "Telephone Number"),
    short("g_em_country", "Country"),
    // SECTION 8
    sec(many("g_occasion", "Are you celebrating anything during your safari?", ["Birthday", "Honeymoon", "Anniversary", "Graduation", "Family reunion", "Other", "No special occasion"]), "Section 8: Special occasions & personal touches"),
    short("g_occasion_other", "Other occasion (please specify)"),
    date("g_occasion_date", "Date of Celebration (if applicable)"),
    one("g_surprise", "Would you like us to arrange a special surprise?", ["Yes", "No", "Please contact me to discuss"]),
    long("g_extra", "Is there anything else you would like us to know to make your safari extra special?"),
    // SECTION 9
    sec(one("g_photo", "Would you be comfortable with Arlanda Tours and Travel taking photographs or videos of you during the safari for our company memories or promotional use?", ["Yes, for company promotional use", "Yes, for personal safari memories only", "No, thank you"]), "Section 9: Photo & communication preferences"),
    many("g_comm", "Preferred Communication Method", ["WhatsApp", "Email", "Telephone"]),
  ] satisfies QDef[],
};

export const STARTER_FORMS = { accommodation: GUEST_FORM, restaurant: GUEST_FORM };    // SECTION 7
    sec(short("g_em_name", "Full Name"), "Section 7: Emergency contact"),
    short("g_em_relationship", "Relationship"),
    short("g_em_phone", "Telephone Number"),
    short("g_em_country", "Country"),
    // SECTION 8
    sec(many("g_occasion", "Are you celebrating anything during your safari?", ["Birthday", "Honeymoon", "Anniversary", "Graduation", "Family reunion", "Other", "No special occasion"]), "Section 8: Special occasions & personal touches"),
    short("g_occasion_other", "Other occasion (please specify)"),
    date("g_occasion_date", "Date of Celebration (if applicable)"),
    one("g_surprise", "Would you like us to arrange a special surprise?", ["Yes", "No", "Please contact me to discuss"]),
    long("g_extra", "Is there anything else you would like us to know to make your safari extra special?"),
    // SECTION 9
    sec(one("g_photo", "Would you be comfortable with Arlanda Tours and Travel taking photographs or videos of you during the safari for our company memories or promotional use?", ["Yes, for company promotional use", "Yes, for personal safari memories only", "No, thank you"]), "Section 9: Photo & communication preferences"),
    many("g_comm", "Preferred Communication Method", ["WhatsApp", "Email", "Telephone"]),
  ] satisfies QDef[],
};

export const STARTER_FORMS = { accommodation: GUEST_FORM, restaurant: GUEST_FORM };    // SECTION 7
    sec(short("g_em_name", "Full Name"), "Section 7: Emergency contact"),
    short("g_em_relationship", "Relationship"),
    short("g_em_phone", "Telephone Number"),
    short("g_em_country", "Country"),
    // SECTION 8
    sec(many("g_occasion", "Are you celebrating anything during your safari?", ["Birthday", "Honeymoon", "Anniversary", "Graduation", "Family reunion", "Other", "No special occasion"]), "Section 8: Special occasions & personal touches"),
    short("g_occasion_other", "Other occasion (please specify)"),
    date("g_occasion_date", "Date of Celebration (if applicable)"),
    one("g_surprise", "Would you like us to arrange a special surprise?", ["Yes", "No", "Please contact me to discuss"]),
    long("g_extra", "Is there anything else you would like us to know to make your safari extra special?"),
    // SECTION 9
    sec(one("g_photo", "Would you be comfortable with Arlanda Tours and Travel taking photographs or videos of you during the safari for our company memories or promotional use?", ["Yes, for company promotional use", "Yes, for personal safari memories only", "No, thank you"]), "Section 9: Photo & communication preferences"),
    many("g_comm", "Preferred Communication Method", ["WhatsApp", "Email", "Telephone"]),
  ] satisfies QDef[],
};

export const STARTER_FORMS = { accommodation: GUEST_FORM, restaurant: GUEST_FORM };

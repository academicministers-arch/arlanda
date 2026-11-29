export const CONTACT = {
  whatsappInternational: "+256 784 966 253",
  whatsappUrl: "https://wa.me/256784966253",
  telUrl: "tel:+256784966253",
  secondPhone: "+256 784 966 253",
  email: "arlandatoursandtraveluganda@gmail.com",
  postal: "P.O. Box 75783, Kampala, Uganda, East Africa",
  location: "Kampala, Uganda, East Africa",
  facebook: "https://web.facebook.com/ArlandaToursandTravel/",
  instagram: "https://www.instagram.com/arlandatoursandtravel/",
  x: "https://twitter.com/ArlandaTours",
  website: "https://arlandatoursandtravel.com",
};
export const WHATSAPP_GREETING = "Hello Arlanda Tours and Travel, I would like to get in touch about my safari.";
export const whatsappLink = (text = WHATSAPP_GREETING) => `${CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`;

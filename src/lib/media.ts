/** Photographs supplied by Arlanda Tours and Travel (stored in /public/images). */
export const SITE = "https://arlandatoursandtravel.com";

export const IMG = {
  valley: { src: "/images/valley-view.jpg", alt: "Smiling man seated on a green wooden railing above a forested rift valley under a cloudy sky", w: 640, h: 360 },
  sunset: { src: "/images/sunset-hero.jpg", alt: "Sun setting over the African savanna with palm trees and a dirt track", w: 640, h: 360 },
  sign: { src: "/images/arlanda-sign.jpg", alt: "Smiling Arlanda team member holding the Arlanda Tours and Travel sign in front of a waterfall", w: 480, h: 640 },
  gorillas: { src: "/images/mountain-gorillas.jpg", alt: "Mountain gorilla family resting in the forest", w: 736, h: 981 },
  // Full-page background for the Personal Information and Contact pages.
  giraffe: { src: "/images/giraffe-savanna.jpg", alt: "Giraffe walking through green savanna grassland", w: 539, h: 340 },
  // Used only as page-header pictures (not in the gallery).
  lions: { src: "/images/lions-game-drive.jpg", alt: "Lions resting in the grass as a safari vehicle looks on", w: 736, h: 736 },
  waterhole: { src: "/images/savanna-waterhole.jpg", alt: "Elephants and zebras at a savanna waterhole at golden hour", w: 736, h: 736 },
};

/**
 * Landing-page photos, in display order. The first one is shown wide (landscape), the second beside it,
 * and the rest in a row underneath. "position" chooses which part of a photo stays visible when it is cropped.
 */
export const MOMENTS: { img: { src: string; alt: string; w: number; h: number }; title: string; position?: string }[] = [
  { img: IMG.sign, title: "Excitement Guaranteed!", position: "50% 47%" },
  { img: IMG.gorillas, title: "Gorilla trekking", position: "50% 30%" },
  { img: IMG.valley, title: "Above the valley", position: "50% 50%" },
];

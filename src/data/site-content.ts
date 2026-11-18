/**
 * Central, editable content for the whole landing page.
 *
 * NOTE ON ASSETS: the brief specifies `.webp` paths, but the files supplied in
 * /public/images are `.png`. The paths below point at the files that actually
 * exist. If you convert the images to `.webp`, update only the `ext` constant.
 */
const ext = "png";

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type ExperienceCategory = "Kayaking" | "Boat Rides" | "Houseboat" | "Accommodation";

export interface Experience {
  id: string;
  category: ExperienceCategory;
  title: string;
  description: string;
  image: ImageAsset;
  /** Where the card links when the offering has no page of its own. */
  href: string;
}

export interface ExperienceCategoryInfo {
  id: ExperienceCategory;
  label: string;
}

export interface ValueHighlight {
  id: string;
  label: string;
  description: string;
}

export interface Testimonial {
  id: string;
  rating: number;
  text: string;
  name: string;
  location?: string;
}

export interface DestinationExperience {
  id: string;
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
  /** Service names this destination experience is booked through. */
  services: string[];
  /** Optional named places associated with this experience (not every item has one). */
  locationLabels?: string[];
}

export interface HouseboatExperience {
  id: string;
  /** Editorial index, e.g. "01". */
  number: string;
  /** Short label shown next to the number, e.g. "Day Experience". */
  label: string;
  heading: string;
  description: string;
  image: ImageAsset;
  ctaLabel: string;
  href: string;
  /** Must match an `Experience.title` below so the Contact form can preselect it. */
  experienceTitle: string;
}

export type GallerySize = "landscape" | "portrait" | "square" | "wide" | "tall";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  size: GallerySize;
}

export interface ContactDetail {
  id: string;
  label: string;
  value: string;
  href?: string;
}

export interface SocialLink {
  id: "instagram" | "facebook";
  label: string;
  /** Leave empty until the real profile URL is supplied – the link is hidden/disabled until then. */
  href: string;
}

export const siteConfig = {
  name: "Bougain Kayak",
  tagline: "Paddle Through Paradise",
  logo: { src: "/brand/logo2.png", width: 1362, height: 221 },
  description:
    "Houseboat cruises, quiet kayaking and traditional boat journeys through the backwaters of Alappuzha, Kerala.",
};

/**
 * Shared opening photograph: the hero scene, the video poster and the boot
 * loader all show the same plate, so the site opens on one image.
 */
export const heroPlate = "/images/hero/layers/desktop/master/sunset-kayak-master.webp";

/**
 * Cinematic hero ("The Wake Signature"), shown at every width. The plates are
 * registered against one another, so their paths live together here.
 */
export const heroScene = {
  layers: {
    background: "/images/hero/layers/desktop/background/background.png",
    foregroundKayak: "/images/hero/layers/desktop/subjects/foreground-kayak.png",
  },
  location: "Alappuzha · Kerala",
  primaryCta: { label: "Book Your Kayak", href: "#contact" },
  secondaryCta: { label: "Watch Experience" },
  /** Preselects this offering in the enquiry form when the hero CTA is used. */
  preselectExperience: "Sunrise & Sunset Kayaking",
  scrollLabel: "Scroll to explore",
  /** Bottom-left editorial strip. `icon` maps to a Lucide component in the Hero. */
  indicators: [
    { id: "kayaking", icon: "waves", label: "Backwater Kayaking" },
    { id: "sunset", icon: "lotus", label: "Sunset Experiences" },
    { id: "nature", icon: "palm", label: "Nature Escapes" },
  ],
} as const;

/**
 * Cinematic "Watch Experience" modal.
 *
 * NOTE: `src` is currently the existing 10s, 1280x720 background clip — it is
 * placeholder content. Swapping in the future 30–45s promo only requires
 * changing `src` (and `poster`), not the modal component.
 */
export const experienceVideo = {
  src: "/videos/kerala-backwaters-hero.mp4",
  poster: heroPlate,
  title: "Bougain Kayak — the experience",
  endTitle: "Ready to experience it?",
  endCta: { label: "Book Your Kayak", href: "#contact" },
  replayLabel: "Watch again",
} as const;

/**
 * In the order the sections appear on the landing page: the header works out
 * which link is current by walking this list from top to bottom.
 */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "#our-story" },
  { label: "Waterways", href: "#destinations" },
  { label: "Experiences", href: "#experiences" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const bookNowLink: NavLink = { label: "Book Now", href: "#contact" };

export const experiencesContent = {
  eyebrow: "What we offer",
  title: "Discover Our",
  accent: "Experiences",
};

export const experienceCategories: ExperienceCategoryInfo[] = [
  { id: "Kayaking", label: "Kayaking" },
  { id: "Boat Rides", label: "Boat Rides" },
  { id: "Houseboat", label: "Houseboat" },
  { id: "Accommodation", label: "Accommodation" },
];

export const experiences: Experience[] = [
  {
    id: "sunrise-sunset-kayaking",
    category: "Kayaking",
    title: "Sunrise & Sunset Kayaking",
    description:
      "Paddle out as the backwaters turn gold, catching the quiet drama of early mornings and fading evenings from the water.",
    image: {
      src: `/images/story/sunset-backwaters.${ext}`,
      alt: "Kayaking on the backwaters at sunset",
    },
    href: "#contact",
  },
  {
    id: "hourly-kayaking",
    category: "Kayaking",
    title: "Hourly Kayaking",
    description:
      "Set your own pace on the water, weaving through calm canals and open stretches at a rhythm that suits you.",
    image: {
      src: `/images/experiences/backwater-kayaking.${ext}`,
      alt: "Kayaker paddling through calm Kerala backwaters",
    },
    href: "#contact",
  },
  {
    id: "private-kayaking",
    category: "Kayaking",
    title: "Private Kayaking",
    description:
      "An unhurried, personal paddle along quieter channels, away from the crowds, for travellers who want the backwaters to themselves.",
    image: {
      src: `/images/story/palm-lined-canal.${ext}`,
      alt: "A quiet palm-lined canal suited to private kayaking",
    },
    href: "#contact",
  },
  {
    id: "shikara-boat-ride",
    category: "Boat Rides",
    title: "Shikara Boat Ride",
    description:
      "Glide along tranquil channels aboard a classic shikara, a graceful way to take in the backwaters at an easy pace.",
    image: {
      src: `/images/experiences/shikara-boat-ride.${ext}`,
      alt: "A shikara boat moving across still backwater",
    },
    href: "#contact",
  },
  {
    id: "country-boat-ride",
    category: "Boat Rides",
    title: "Country Boat Ride",
    description:
      "Travel the traditional way aboard a handcrafted country boat, through village waterways and paddy-field canals.",
    image: {
      src: `/images/story/kuttanad-paddy-fields.${ext}`,
      alt: "Country boat route through Kuttanad's paddy-field canals",
    },
    href: "#contact",
  },
  {
    id: "houseboat-day",
    category: "Houseboat",
    title: "Houseboat – Day",
    description:
      "Spend a day adrift aboard a traditional kettuvallam, watching canals, coconut groves and village life slide gently by.",
    image: {
      src: `/images/experiences/houseboat-cruise.${ext}`,
      alt: "A traditional houseboat gliding along an Alappuzha canal by day",
    },
    href: "#contact",
  },
  {
    id: "houseboat-overnight",
    category: "Houseboat",
    title: "Houseboat – Overnight",
    description:
      "Stay aboard as evening settles over the backwaters, for a slower, overnight journey through Alappuzha's waterways.",
    image: {
      src: `/images/story/houseboat-interior.${ext}`,
      alt: "Interior of a houseboat prepared for an overnight stay",
    },
    href: "#contact",
  },
  {
    id: "stays",
    category: "Accommodation",
    title: "Stays",
    description:
      "Rest ashore between journeys on the water, with accommodation to extend your time in Alappuzha.",
    image: {
      src: `/images/story/village-life.${ext}`,
      alt: "Village life beside the Kerala backwaters",
    },
    href: "#contact",
  },
];

/**
 * No verified business statistics (guest counts, ratings, years of operation)
 * have been supplied, so this section presents honest, non-numeric brand
 * attributes instead of fabricated metrics.
 */
export const valueHighlightsContent = {
  eyebrow: "Why travel with us",
  title: "Rooted in the",
  accent: "Alappuzha backwaters",
};

export const valueHighlights: ValueHighlight[] = [
  {
    id: "backwaters",
    label: "Alappuzha Backwaters",
    description: "Vembanad Lake, Kainakary, Punnamada Lake and the canals around them.",
  },
  {
    id: "kettuvallam",
    label: "Traditional Kettuvallam",
    description: "Handcrafted rice-boat houseboats, for day cruises or overnight stays.",
  },
  {
    id: "kayaking",
    label: "Guided Kayaking",
    description: "Sunrise, sunset, hourly and private routes through quiet waterways.",
  },
  {
    id: "local",
    label: "Local Waterways",
    description: "Shikara and country boats reaching canals larger boats cannot.",
  },
];

export const testimonialsContent = {
  eyebrow: "Guest voices",
  title: "Stories from the",
  accent: "Water",
  note: "Sample reviews shown as placeholders – not verified guest testimonials. Replace with genuine reviews.",
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    rating: 5,
    text: "Placeholder review: a calm, beautifully paced day on the water with the sounds of the village drifting past.",
    name: "Sample guest 1",
    location: "Location placeholder",
  },
  {
    id: "t2",
    rating: 5,
    text: "Placeholder review: paddling through narrow canals at sunrise was the highlight of our Kerala journey.",
    name: "Sample guest 2",
    location: "Location placeholder",
  },
  {
    id: "t3",
    rating: 5,
    text: "Placeholder review: warm hosts, a comfortable houseboat and food that tasted like Kerala at its best.",
    name: "Sample guest 3",
    location: "Location placeholder",
  },
];

export const storyContent = {
  intro: {
    title: "Our",
    accent: "Story",
    description:
      "A journey inspired by the natural beauty, traditions, and unforgettable experiences of Kerala's backwaters.",
    image: {
      src: `/images/story/palm-lined-canal.${ext}`,
      alt: "Palm-lined canal in the Kerala backwaters",
    },
  },
  eyebrow: "Rooted in Alappuzha",
  title: "Life along the",
  accent: "slow water",
  paragraph:
    "The backwaters of Kerala are more than a destination. They are a living landscape of villages, paddy fields and canals where life moves at the pace of the tide.",
  support:
    "We design every journey to bring you closer to that rhythm, with local hosts, quiet routes and time to simply be present on the water.",
  image: {
    src: `/images/story/village-life.${ext}`,
    alt: "Everyday village life beside the Kerala backwaters",
  },
  cta: { label: "Plan Your Journey", href: "#contact" },
};

export const destinationsIntro = {
  eyebrow: "The Backwaters of Kerala",
  title: "Explore Alappuzha's",
  accent: "Waterways",
  description:
    "From expansive backwaters and peaceful canals to hidden village waterways and beautiful waterfront stays, discover the different sides of Alleppey's backwater landscape.",
  image: {
    src: "/images/destinations/alappuzha-backwaters.jpg",
    alt: "Panoramic view of the Alappuzha backwaters in Kerala",
  },
  scrollLabel: "Discover more",
};

export const destinationsStoryContent = {
  eyebrow: "Five ways to explore",
  title: "Every Waterway Has a",
  accent: "Story",
};

export const destinationExperiences: DestinationExperience[] = [
  {
    id: "open-backwaters",
    number: "01",
    title: "The Open Backwaters",
    description:
      "Explore the expansive waterways of Alleppey, including Vembanad Lake, Kainakary and Punnamada Lake, through scenic houseboat journeys.",
    image: {
      src: "/images/destinations/open-backwaters.jpg",
      alt: "Open expanse of the Alappuzha backwaters",
    },
    services: ["Day Houseboat", "Overnight Houseboat"],
    locationLabels: ["Vembanad Lake", "Kainakary", "Punnamada Lake"],
  },
  {
    id: "narrow-canals",
    number: "02",
    title: "The Narrow Canals",
    description:
      "Discover peaceful narrow waterways lined with coconut trees and the natural beauty of Alleppey's backwaters.",
    image: {
      src: "/images/destinations/narrow-canals.jpg",
      alt: "Narrow canal lined with coconut trees in Alleppey",
    },
    services: ["Shikara Boat Ride", "Country Boat Ride", "Kayaking"],
  },
  {
    id: "hidden-village-waterways",
    number: "03",
    title: "Hidden Village Waterways",
    description:
      "Explore Kainakary Village and the quieter hidden villages of Alleppey, where narrow waterways are accessible through small boats and traditional country boats.",
    image: {
      src: "/images/destinations/kainakary-village.jpg",
      alt: "Waterway through Kainakary Village in Alleppey",
    },
    services: ["Country Boat Ride"],
    locationLabels: ["Kainakary Village"],
  },
  {
    id: "islands-quiet-waters",
    number: "04",
    title: "Islands & Quiet Waters",
    description:
      "Experience the quieter waters and surrounding islands through kayaking adventures.",
    image: {
      src: "/images/destinations/backwater-islands.png",
      alt: "Quiet backwater islands around Alleppey",
    },
    services: ["Kayaking"],
  },
  {
    id: "stay-beside-the-water",
    number: "05",
    title: "Stay Beside the Water",
    description: "Enjoy relaxing stays with beautiful lake views or beach views.",
    image: {
      src: "/images/destinations/lake-view-stays.jpg",
      alt: "Lake-view stay beside the Alappuzha backwaters",
    },
    services: ["Lake-view Stays", "Beach-view Stays"],
  },
];

export const luxuryContent = {
  eyebrow: "The Houseboat Experience",
  title: "Kettuvallam",
  accent: "Houseboat",
  supportingHeading: "Two ways to experience the backwaters.",
  description:
    "Spend time aboard a handcrafted traditional rice-boat houseboat, whether you choose a daytime cruise or an overnight stay.",
};

/** Looks up an `Experience.title` by id, so the two fields below never drift apart. */
function experienceTitleFor(id: string): string {
  return experiences.find((item) => item.id === id)?.title ?? "";
}

export const houseboatExperiences: HouseboatExperience[] = [
  {
    id: "houseboat-day",
    number: "01",
    label: "Day Experience",
    heading: "Chase the Daylight",
    description:
      "Experience the beauty of Alleppey's expansive backwaters aboard a traditional houseboat.",
    image: {
      src: `/images/experiences/houseboat-cruise.${ext}`,
      alt: "A traditional Kettuvallam houseboat cruising the sunlit Alappuzha backwaters by day",
    },
    ctaLabel: "Enquire About Day Houseboat",
    href: "#contact",
    experienceTitle: experienceTitleFor("houseboat-day"),
  },
  {
    id: "houseboat-overnight",
    number: "02",
    label: "Overnight Experience",
    heading: "Stay With the Water",
    description:
      "Experience the backwaters through an overnight houseboat stay, surrounded by the peaceful atmosphere of Kerala's waterways.",
    image: {
      src: `/images/story/houseboat-interior.${ext}`,
      alt: "Warmly lit wooden houseboat bedroom interior with a view of the backwaters",
    },
    ctaLabel: "Enquire About Overnight Houseboat",
    href: "#contact",
    experienceTitle: experienceTitleFor("houseboat-overnight"),
  },
];

export const galleryContent = {
  eyebrow: "Gallery",
  title: "Alappuzha, Frame by",
  accent: "Frame",
  description:
    "Scroll to turn the wheel, drag it round, or tap a frame to bring it to the top. Open the photograph in the middle to see it in full.",
};

const galleryAlt = (n: number) => `Kerala backwaters moment – gallery photograph ${n} of 8`;

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: `/images/gallery/gallery-01.${ext}`, alt: galleryAlt(1), width: 1376, height: 768, size: "landscape" },
  { id: "g2", src: `/images/gallery/gallery-02.${ext}`, alt: galleryAlt(2), width: 1080, height: 791, size: "portrait" },
  { id: "g3", src: `/images/gallery/gallery-03.${ext}`, alt: galleryAlt(3), width: 1290, height: 860, size: "square" },
  { id: "g4", src: `/images/gallery/gallery-04.${ext}`, alt: galleryAlt(4), width: 1418, height: 847, size: "wide" },
  { id: "g5", src: `/images/gallery/gallery-05.${ext}`, alt: galleryAlt(5), width: 1200, height: 900, size: "tall" },
  { id: "g6", src: `/images/gallery/gallery-06.${ext}`, alt: galleryAlt(6), width: 1290, height: 860, size: "landscape" },
  { id: "g7", src: `/images/gallery/gallery-07.${ext}`, alt: galleryAlt(7), width: 1529, height: 860, size: "portrait" },
  { id: "g8", src: `/images/gallery/gallery-08.${ext}`, alt: galleryAlt(8), width: 1200, height: 800, size: "square" },
];

export const contactContent = {
  eyebrow: "Booking enquiry",
  title: "Begin Your",
  accent: "Backwater Journey",
  description:
    "Tell us what you have in mind and we will help shape the perfect day, or days, on the water.",
  demoNotice:
    "Demo form: submissions are validated in the browser only and are not sent anywhere until an enquiry endpoint, email service or WhatsApp destination is configured.",
  otherOption: "Not sure yet / custom journey",
  maxGuests: 20,
};

/** Placeholder contact details – replace with real information. */
export const contactDetails: ContactDetail[] = [
  { id: "phone", label: "Phone", value: "+91 00000 00000 (placeholder)" },
  { id: "email", label: "Email", value: "hello@example.com (placeholder)" },
  { id: "location", label: "Location", value: "Alappuzha, Kerala, India" },
  { id: "hours", label: "Hours", value: "Daily, hours to be confirmed" },
];

/** Real profile URLs have not been supplied yet – leave `href` empty until they are. */
export const socialLinks: SocialLink[] = [
  { id: "instagram", label: "Instagram", href: "" },
  { id: "facebook", label: "Facebook", href: "" },
];

export const sectionIds = {
  home: "home",
  experiences: "experiences",
  stats: "stats",
  testimonials: "testimonials",
  story: "our-story",
  destinations: "destinations",
  luxury: "luxury",
  gallery: "gallery",
  contact: "contact",
} as const;

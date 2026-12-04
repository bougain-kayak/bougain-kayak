/**
 * Copy for the scroll story on the landing page.
 *
 * Every factual claim about the paddles (hours, what is included, the
 * cancellation window, who can come) is taken from the experience pages in
 * `src/data/experiences`, so the story never promises something the detail
 * pages do not.
 */
import type { ImageAsset } from "./site-content";

export interface StorySegment {
  text: string;
  /** Rendered in the accent colour, in italic serif. */
  accent?: boolean;
}

export const prologue = {
  kicker: "Prologue",
  coordinates: "9.49° N · 76.33° E",
  statement: [
    { text: "In Alappuzha, the roads are made of" },
    { text: "water.", accent: true },
    {
      text: "They slip past paddy fields and palm groves, under footbridges and right up to front doors. And the best of them are too narrow for anything but a",
    },
    { text: "paddle.", accent: true },
  ] satisfies StorySegment[],
  note: "Follow the line. It is the route we paddle.",
};

export const waterRoads = {
  number: "01",
  label: "The place",
  title: "Where the roads are",
  accent: "water",
  lead: "Between the Arabian Sea and India's longest lake lies a town that never needed streets.",
  paragraphs: [
    "Canals, lagoons and slow rivers knit Alappuzha together. People here have travelled by boat for generations, and the water still carries the day: the ferry to school, the vegetables to market, the fisherman home.",
  ],
  facts: [
    {
      id: "vembanad",
      name: "Vembanad",
      detail: "India's longest lake, and the open water at the end of every canal.",
    },
    {
      id: "kuttanad",
      name: "Kuttanad",
      detail: "Rice fields farmed below sea level, held back by hand-built banks.",
    },
    {
      id: "kainakary",
      name: "Kainakary",
      detail: "A village where the front path is a canal and the bus is a boat.",
    },
  ],
  image: {
    src: "/images/houseboat/houseboat-01.jpg",
    alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
  } satisfies ImageAsset,
  inset: {
    src: "/images/kayaking/kayaking-11.jpg",
    alt: "Two kayakers crossing open water near a small backwater island",
  } satisfies ImageAsset,
};

export const narrowWater = {
  number: "02",
  label: "The way in",
  title: "Where the big boats",
  accent: "can't follow",
  lead: "Houseboats keep to the wide channels. Village life happens in the narrow ones.",
  quote:
    "A kayak makes no noise to apologise for. You arrive inside the backwaters rather than passing through them.",
  points: [
    {
      id: "silent",
      title: "Silent",
      detail: "No engine and no wake. For most of the way, the loudest thing on the water is your own paddle.",
    },
    {
      id: "low",
      title: "At the waterline",
      detail: "You sit level with the lilies, the kingfishers, and the steps where the day's washing gets done.",
    },
    {
      id: "narrow",
      title: "Slim enough",
      detail: "Shaded canals under leaning palms, and corners of Kainakary that larger boats slide straight past.",
    },
  ],
  image: {
    src: "/images/kayaking/kayaking-13.jpg",
    alt: "Two kayakers paddling past a canal-side home in the Alappuzha backwaters",
  } satisfies ImageAsset,
  inset: {
    src: "/images/kayaking/kayaking-10.jpg",
    alt: "Three kayaks travelling together through a shaded canal overhung with coconut palms",
  } satisfies ImageAsset,
};

export const waterways = {
  number: "03",
  label: "The waterways",
};

export const dayOnWater = {
  number: "04",
  label: "The light",
  title: "One day,",
  accent: "two golden hours",
  scenes: [
    {
      id: "first-light",
      marker: "06:00",
      title: "First light",
      description:
        "Mist is still lying on the water when you push off. The canals are glass, and for an hour the lake feels like it belongs to you.",
      image: {
        src: "/images/kayaking/kayaking-22.jpg",
        alt: "A tandem kayak crossing misty water at first light",
      } satisfies ImageAsset,
    },
    {
      id: "canals",
      marker: "06:30",
      title: "Into the canals",
      description:
        "Beneath leaning coconut palms, past homes where the kettle is only just on. The village wakes up around you.",
      image: {
        src: "/images/canoe/canoe-02.jpg",
        alt: "A traditional canoe moving along a palm-lined village canal",
      } satisfies ImageAsset,
    },
    {
      id: "golden-hour",
      marker: "17:40",
      title: "Golden hour",
      description:
        "The lake turns copper and the palms go to silhouette. Tea on the bank, then home with the sky still burning behind you.",
      image: {
        src: "/images/kayaking/kayaking-24.jpg",
        alt: "A kayaker paddling into the setting sun as the backwaters glow gold",
      } satisfies ImageAsset,
    },
  ],
};

export const madeEasy = {
  number: "05",
  label: "With Bougain",
  title: "You bring the curiosity.",
  accent: "We handle the water.",
  lead: "Most of our guests have never held a paddle. Four small steps are all that stand between you and the water.",
  steps: [
    {
      id: "when",
      /** Which Lottie animation illustrates the step. */
      icon: "calendar",
      kicker: "Before you arrive",
      title: "Tell us when",
      detail:
        "Sunrise or sunset, one hour or three. Tell us where you are staying and we will arrange the ride to the launch point.",
    },
    {
      id: "briefing",
      icon: "jacket",
      kicker: "At the launch",
      title: "A briefing and a fitted jacket",
      detail:
        "Every paddle starts with a safety briefing and a life jacket fitted to you. No experience is needed.",
    },
    {
      id: "route",
      icon: "route",
      kicker: "On the water",
      title: "Calm water, chosen for the day",
      detail:
        "Sheltered routes with a safe line back, picked for the day's conditions. Add a guide if you would like one.",
    },
    {
      id: "tea",
      icon: "tea",
      kicker: "On the bank",
      title: "Tea before the paddle home",
      detail:
        "On paddles of two hours or more, pull in for hot tea or coffee, then take the easy way back through the village.",
    },
  ],
  assurances: [
    "Children welcome",
    "Guide optional",
    "Full refund up to 24 hours before",
  ],
  cta: { label: "Plan My Paddle", href: "#contact" },
  /** Preselected in the enquiry form when the CTA above is used. */
  preselectExperience: "Sunrise & Sunset Kayaking",
} as const;

export const chooseWater = {
  number: "06",
  label: "The experiences",
  title: "Choose your",
  accent: "water",
  lead: "Paddle it, drift it or sleep on it. Every journey starts from the same quiet canals.",
  hint: "Scroll to drift",
  outro: {
    title: "Not sure which one?",
    detail: "Tell us how long you have and who is coming. We will suggest the water that fits.",
    cta: { label: "Ask Us", href: "#contact" },
  },
};

export const finale = {
  number: "07",
  label: "Your turn",
  title: "The water is ready",
  accent: "when you are.",
  lead: "Pick a morning or an evening. Tell us where you are staying. We will take care of the rest.",
};

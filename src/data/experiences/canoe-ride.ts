import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import { dayTripCancellation, noAlcoholOnTheWater, waterTripInfo } from "./shared";

const canoeRide: ExperienceDetail = {
  slug: "canoe-ride",
  experienceId: "canoe-ride",
  metaTitle: "Traditional Canoe Ride in Alleppey",
  metaDescription:
    "A gentle wooden canoe ride through the Alappuzha backwaters, poled by a local boatman beneath a woven palm canopy through quiet canals at midday or sunset.",
  metaImage: {
    url: "/images/canoe/canoe-01.jpg",
    width: 900,
    height: 1600,
    alt: "Guests under the woven canopy of a traditional canoe as the sun sets over the backwaters",
  },
  hero: {
    eyebrow: "Boat Rides · Alappuzha Backwaters",
    headingLines: ["A Traditional"],
    headingAccent: "Canoe Ride",
    tagline:
      "No engine, no paddle to manage yourself — just a narrow wooden canoe, a woven canopy, and a boatman who knows every bend in the canal.",
    image: {
      src: "/images/canoe/canoe-01.jpg",
      alt: "Guests under the woven canopy of a traditional canoe as the sun sets over the backwaters",
    },
    primaryCta: { label: "Enquire About the Canoe Ride", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["1 to 2 hours"] },
    {
      id: "time",
      icon: "time",
      label: "Start times",
      values: ["Daytime canals", "Sunset, on request"],
    },
    { id: "guests", icon: "guests", label: "Boat", values: ["A boatman, plus your party"] },
    { id: "pickup", icon: "pickup", label: "Pick-up", values: ["Offered on request"] },
  ],
  overview: {
    eyebrow: "The ride",
    title: "Someone else",
    accent: "does the paddling",
    lead:
      "A canoe ride asks nothing of you. You sit back under a woven palm canopy, usually on cushions rather than a kayak seat, while a boatman who has worked these canals for years poles or paddles you through them. It is the oldest way to move through the backwaters, and still one of the nicest.",
    paragraphs: [
      "The canoe is narrow enough to fit canals a shikara never could, and quiet enough that you hear the place rather than an engine. Village homes come right down to the water, stone steps lead into small gardens, and the boatman will usually point out whatever you are about to miss.",
      "Most rides run through the afternoon and into the narrow village canals; ask for the sunset window and the same canoe carries you out toward open water as the light goes, for a slower, more romantic hour on the backwaters. Either way, the pace is set by the pole, not the clock.",
    ],
    pullQuote:
      "A canoe does not compete with the view. There is nothing to steer, nothing to paddle — just the water going by.",
    image: {
      src: "/images/canoe/canoe-02.jpg",
      alt: "A couple seated in a traditional canoe with a woven canopy, moving along a narrow backwater canal",
    },
    insetImage: {
      src: "/images/country-boat/country-boat-02.jpg",
      alt: "A narrow canal shaded by coconut palms in the Alappuzha backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "How it goes",
    title: "An Hour Under",
    accent: "the Canopy",
  },
  sessions: [
    {
      id: "canoe",
      label: "Canoe ride",
      time: "1 – 2 hours",
      heading: "Poled through the canals, at the boatman's pace",
      description:
        "There is no briefing to sit through and no paddle to learn. You step in, the boatman pushes off, and the only thing left to do is watch the canal go by.",
      image: {
        src: "/images/canoe/canoe-02.jpg",
        alt: "A couple seated in a traditional canoe moving along a narrow backwater canal",
      },
      moments: [
        {
          id: "board",
          marker: "Start",
          title: "Settle in",
          description:
            "Cushions, a woven canopy overhead, and life jackets on before the boatman pushes off.",
        },
        {
          id: "canals",
          marker: "Into the canal",
          title: "The village canals",
          description:
            "Garden steps, stone walls and canal-side homes, close enough to touch from the gunwale.",
        },
        {
          id: "turn",
          marker: "Midway",
          title: "The boatman's route",
          description:
            "A quiet loop through whichever stretch is calmest that day, often with a story or two along the way.",
        },
        {
          id: "return",
          marker: "Finish",
          title: "Back to the bank",
          description:
            "An easy return to where you started — or, on the sunset option, a last turn toward open water first.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the water",
    title: "What the Canoe",
    accent: "Gives You",
  },
  highlights: [
    {
      id: "no-effort",
      number: "01",
      title: "Nothing to paddle yourself",
      description:
        "The boatman does the work, which makes this the easiest way onto the water for grandparents, young children, or anyone who would simply rather sit and look.",
      image: {
        src: "/images/canoe/canoe-01.jpg",
        alt: "Guests relaxing in a canopied canoe on the backwaters at sunset",
      },
    },
    {
      id: "narrow-canals",
      number: "02",
      title: "Canals almost nothing else reaches",
      description:
        "A canoe draws very little water and needs very little width, so it reaches garden steps and backwater gardens that even a shikara has to pass by.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow jungle-shaded canal in the Alappuzha backwaters",
      },
    },
    {
      id: "sunset",
      number: "03",
      title: "A proper sunset option",
      description:
        "Ask for the evening window and the ride is timed to carry you toward open water as the sky turns, under the same woven canopy, with nothing to do but watch it.",
      image: {
        src: "/images/canoe/canoe-02.jpg",
        alt: "A traditional canoe on a village canal in the Alappuzha backwaters",
      },
    },
    {
      id: "local-boatman",
      number: "04",
      title: "A boatman who knows the canal",
      description:
        "This is still, in places, somebody's daily route to the next village. The person poling you through it usually has a story about most of what you pass.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "A traditional canal-side home in the Alappuzha backwaters",
      },
    },
  ],
  inclusions: {
    eyebrow: "The detail",
    title: "What's Included,",
    accent: "and what isn't",
    includedLabel: "Included",
    included: [
      "A traditional canoe with a woven canopy",
      "A local boatman for the full ride",
      "Life jackets",
      "A route through the village canals, or out toward open water for the sunset option",
      "Your own camera or drone is welcome on board",
    ],
    excludedLabel: "Not included",
    excluded: [
      "Food and drink, which can be bought along the route at your own expense.",
      noAlcoholOnTheWater,
    ],
  },
  meeting: {
    eyebrow: "Getting there",
    title: "Meeting Point &",
    accent: "Pick-up",
    addressLabel: "Starting point",
    address: "Alappuzha, Kerala — launch point confirmed with your booking",
    pickupLabel: "Pick-up",
    pickup:
      "Pick-up is offered. Tell us where you are staying when you enquire and we will arrange the ride to the launch point.",
    infoLabel: "Good to know",
    info: waterTripInfo,
    cancellationLabel: "Cancellation",
    cancellation: dayTripCancellation,
  },
  notesIntro: {
    eyebrow: "Before you go",
    title: "Questions,",
    accent: "answered",
  },
  notes: [
    {
      id: "canoe-vs-kayak",
      question: "How is this different from kayaking?",
      answer:
        "On a kayak, you paddle yourself. On a canoe ride, a boatman does — you sit under the canopy and watch the canals go by. It suits travellers who want the backwaters without the effort, including children and older guests.",
    },
    {
      id: "canoe-vs-shikara",
      question: "How is this different from a shikara?",
      answer:
        "A shikara is larger, motorised, and better suited to longer distances and open water. A canoe is smaller, quieter, human-powered, and reaches narrower canals — the right choice for an intimate, unhurried hour rather than a long cruise.",
    },
    {
      id: "how-long",
      question: "How long does a canoe ride last?",
      answer:
        "Most rides run one to two hours. Tell us when you enquire if you would like it shorter or longer, and we will do our best to match it.",
    },
    {
      id: "sunset-option",
      question: "Can we book it specifically for sunset?",
      answer:
        "Yes, on request. We will time the route so you reach open water, or a wide stretch of canal, as the light turns.",
    },
    {
      id: "children",
      question: "Is it suitable for children or older guests?",
      answer:
        "It is usually the gentlest option we offer, since nobody in the boat has to paddle. Life jackets are provided, and the boatman sets a calm, steady pace throughout.",
    },
    {
      id: "weather",
      question: "What if it rains?",
      answer:
        "Light rain does not usually stop a canoe ride, since the canopy gives some shelter. If conditions turn genuinely unsafe we will move your slot or refund it.",
    },
  ],
  cta: {
    title: "Let someone else",
    accent: "paddle, for once.",
    description:
      "Tell us how many of you are coming, whether you would like the daytime canals or the sunset window, and where you are staying.",
    primaryCta: { label: "Enquire About the Canoe Ride", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default canoeRide;

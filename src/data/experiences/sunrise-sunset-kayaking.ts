import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import {
  buyYourOwnMeals,
  dayTripCancellation,
  noAlcoholOnTheWater,
  waterTripInfo,
} from "./shared";

const sunriseSunsetKayaking: ExperienceDetail = {
  slug: "sunrise-sunset-kayaking",
  experienceId: "sunrise-sunset-kayaking",
  metaTitle: "Sunrise & Sunset Kayaking in Alleppey",
  metaDescription:
    "A two-hour sunrise or sunset kayak trip through the canals of Alappuzha and onto Vembanad Lake. Kayak, safety gear, tea and snacks included, with pick-up offered.",
  metaImage: {
    url: "/images/kayaking/kayaking-05.jpg",
    width: 960,
    height: 1280,
    alt: "A kayak on the Alappuzha backwaters as the sun sets behind the palms",
  },
  hero: {
    eyebrow: "Kayaking · Alappuzha Backwaters",
    headingLines: ["Sunrise & Sunset"],
    headingAccent: "Kayaking",
    tagline:
      "Two hours on still water, at the two hours of the day when the Alappuzha backwaters are at their most beautiful.",
    image: {
      src: "/images/kayaking/kayaking-05.jpg",
      alt: "A kayak on the Alappuzha backwaters as the sun sets behind the palms",
    },
    primaryCta: { label: "Enquire About This Paddle", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["2 hours on the water"] },
    {
      id: "time",
      icon: "time",
      label: "Start times",
      values: ["6:00 AM – 8:00 AM", "4:30 PM – 6:30 PM"],
    },
    { id: "pickup", icon: "pickup", label: "Pick-up", values: ["Offered on request"] },
    {
      id: "languages",
      icon: "languages",
      label: "Spoken",
      values: ["English · Malayalam", "Hindi · Tamil"],
    },
  ],
  overview: {
    eyebrow: "The paddle",
    title: "Quiet water, and",
    accent: "time to notice it",
    lead:
      "Our kayak journeys run for two hours and begin in Alappuzha, slipping out of narrow village canals into the wide, open stretches of Vembanad Lake. You set the pace. We keep you pointed at the quietest water.",
    paragraphs: [
      "Nothing about it is rushed. Coconut palms lean over the canal and lay their reflections across the surface. Fishermen work their nets. Birds call from the far bank. For most of the way, the loudest thing on the water is your own paddle.",
      "It is not only an adventure. It is a way of slowing down enough to notice a village going about its day along the waterline, and that is the part guests tend to carry home. First-timers and seasoned paddlers find the same balance here: enough movement to feel alive, enough stillness to remember it by.",
    ],
    pullQuote:
      "Unlike a houseboat or a motorised ride, a kayak makes no noise to apologise for. You arrive inside the backwaters rather than passing through them.",
    image: {
      src: "/images/country-boat/country-boat-02.jpg",
      alt: "A narrow canal lined with coconut trees in the Alappuzha backwaters",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-07.jpg",
      alt: "A kayaker paddling through calm Kerala backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "Two windows, two moods",
    title: "Choose Your",
    accent: "Light",
  },
  sessions: [
    {
      id: "sunrise",
      label: "Sunrise",
      time: "6:00 AM – 8:00 AM",
      heading: "The backwaters, before anyone else",
      description:
        "Mist is still lying on the water when you push off. The canals are glass, the light comes in low and gold, and the village is only just waking — the one window in the day when the lake feels like it belongs to you.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
      },
      moments: [
        {
          id: "first-light",
          marker: "06:00",
          title: "First light",
          description:
            "Safety briefing, jackets on, then a push off from the Nehru Trophy ward with mist still across the canal.",
        },
        {
          id: "canals",
          marker: "06:30",
          title: "Into the canals",
          description:
            "Paddle beneath leaning coconut palms, past homes where the kettle is only just on.",
        },
        {
          id: "open-water",
          marker: "07:10",
          title: "Open water",
          description:
            "The canal widens into Vembanad Lake as the sun clears the far treeline and the colour turns.",
        },
        {
          id: "tea",
          marker: "07:40",
          title: "Tea on the bank",
          description:
            "Pull in for hot tea or coffee and a snack, then an easy paddle back through the village.",
        },
      ],
    },
    {
      id: "sunset",
      label: "Sunset",
      time: "4:30 PM – 6:30 PM",
      heading: "Paddling into the gold",
      description:
        "The afternoon heat lifts, a breeze comes off the lake and the whole sky goes to work. Evening is the social hour on the backwaters — boats heading home, children on the banks, kingfishers making their last runs of the day.",
      image: {
        src: "/images/kayaking/kayaking-05.jpg",
        alt: "The Alappuzha backwaters glowing copper at sunset",
      },
      moments: [
        {
          id: "afternoon",
          marker: "16:30",
          title: "Afternoon calm",
          description:
            "Set out as the heat breaks, with the water flat and the light beginning to soften.",
        },
        {
          id: "village-hour",
          marker: "17:00",
          title: "Village hour",
          description:
            "Drift through the evening rhythm of Kainakary — nets, laundry at the steps, children waving from the bank.",
        },
        {
          id: "golden-hour",
          marker: "17:40",
          title: "Golden hour",
          description:
            "Reach the open backwaters as the lake turns copper and the palms go to silhouette.",
        },
        {
          id: "last-light",
          marker: "18:10",
          title: "Last light",
          description:
            "Tea on the bank, then back through the canals with the sky still burning behind you.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the water",
    title: "What the Paddle",
    accent: "Gives You",
  },
  highlights: [
    {
      id: "canals",
      number: "01",
      title: "Scenic canals and villages",
      description:
        "Glide past narrow canals shaded by coconut trees, traditional homes perched on the bank, and fishermen casting nets in the low light. On a kayak you notice the details larger boats slide straight past.",
      image: {
        src: "/images/kayaking/kayaking-08.jpg",
        alt: "A palm-lined canal in the Kerala backwaters",
      },
    },
    {
      id: "village-life",
      number: "02",
      title: "Village life up close",
      description:
        "Kainakary goes about its day along the waterline: women washing clothes at the steps, a boat being bailed out, children waving as you pass. Nothing staged, nothing arranged for visitors.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Everyday village life beside the Kerala backwaters",
      },
    },
    {
      id: "birds",
      number: "03",
      title: "Birds on the water",
      description:
        "Kingfishers, egrets, cormorants and herons work the same quiet channels you do. Bring a camera, or your own drone if you travel with one, because you will want it.",
      image: {
        src: "/images/country-boat/country-boat-03.jpg",
        alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
      },
    },
    {
      id: "beginner-friendly",
      number: "04",
      title: "Routes that suit beginners",
      description:
        "Every route is chosen for calm, sheltered water and a safe line back, so a first-timer and a seasoned paddler can share the same morning comfortably. One hour, two, or three — the length is yours.",
      image: {
        src: "/images/kayaking/kayaking-11.jpg",
        alt: "Quiet backwater islands near Alappuzha",
      },
    },
  ],
  inclusions: {
    eyebrow: "The detail",
    title: "What's Included,",
    accent: "and what isn't",
    includedLabel: "Included",
    included: [
      "Kayak, paddle and a fitted life jacket",
      "Safety briefing before you push off",
      "The Kainakary village-life route through the canals",
      "Tea or coffee on the bank",
      "Snacks",
      "Your own camera or drone is welcome on board",
      "A disposable rain cover through the monsoon, if it is needed",
      "An optional guide, at additional cost",
    ],
    excludedLabel: "Not included",
    excluded: [buyYourOwnMeals, noAlcoholOnTheWater],
  },
  meeting: {
    eyebrow: "Getting there",
    title: "Meeting Point &",
    accent: "Pick-up",
    addressLabel: "Starting point",
    address: "Nehru Trophy Ward, Alappuzha, Kerala",
    pickupLabel: "Pick-up",
    pickup:
      "Pick-up is offered. Tell us where you are staying when you enquire and we will arrange the ride to the launch point.",
    infoLabel: "Good to know",
    info: waterTripInfo,
    cancellationLabel: "Cancellation",
    cancellation: dayTripCancellation,
  },
  notesIntro: {
    eyebrow: "Before you paddle",
    title: "Questions,",
    accent: "answered",
  },
  notes: [
    {
      id: "experience-needed",
      question: "Do I need any kayaking experience?",
      answer:
        "No. The routes are chosen for calm, sheltered water, and you get a full safety briefing before you push off. Most of our guests are paddling for the first time.",
    },
    {
      id: "what-to-bring",
      question: "What should I wear and bring?",
      answer:
        "Light, quick-drying clothes, a hat and sunscreen. Sandals, or anything you do not mind getting wet. Keep phones and cameras in a dry bag, and tell us if you need one.",
    },
    {
      id: "children",
      question: "Can children come along?",
      answer:
        "Yes. Infant seats are available and children paddle with an adult. Let us know ages when you enquire so we can set up the right boat and the right jackets.",
    },
    {
      id: "weather",
      question: "What happens if it rains?",
      answer:
        "Light rain is part of the backwaters, and we hand out disposable rain covers through the monsoon. If conditions turn genuinely unsafe we will move your slot or refund it.",
    },
    {
      id: "duration",
      question: "How long is it, really?",
      answer:
        "Two hours on the water, including the stop for tea. Allow a little extra for the briefing and for pick-up. Shorter one-hour and longer three-hour routes can be arranged.",
    },
    {
      id: "guide",
      question: "Is there a guide with us?",
      answer:
        "A guide is optional, at additional cost, and worth it if you would like the village and the birdlife explained as you go. Without one you still get the route, the briefing and support on the water.",
    },
  ],
  cta: {
    title: "Two hours.",
    accent: "The best light of the day.",
    description:
      "Tell us which window you want — sunrise or sunset — how many of you are paddling, and where you are staying. We will take care of the rest.",
    primaryCta: { label: "Enquire About This Paddle", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default sunriseSunsetKayaking;

import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import {
  buyYourOwnMeals,
  dayTripCancellation,
  noAlcoholOnTheWater,
  waterTripInfo,
} from "./shared";

const hourlyKayaking: ExperienceDetail = {
  slug: "hourly-kayaking",
  experienceId: "hourly-kayaking",
  metaTitle: "Hourly Kayaking in Alappuzha Backwaters",
  metaDescription:
    "Kayak the Alleppey backwaters by the hour — one, two or three hours through Alappuzha village canals and out onto Vembanad Lake, with safety gear, briefing and tea.",
  metaImage: {
    url: "/images/kayaking/kayaking-07.jpg",
    width: 960,
    height: 1280,
    alt: "A kayaker paddling through the calm Kerala backwaters",
  },
  hero: {
    eyebrow: "Kayaking · Alappuzha Backwaters",
    headingLines: ["Kayaking by"],
    headingAccent: "the Hour",
    tagline:
      "One hour, two, or three. You choose how far into the backwaters you want to go, and we plan the route to fit it.",
    image: {
      src: "/images/kayaking/kayaking-07.jpg",
      alt: "A kayaker paddling through the calm Kerala backwaters",
    },
    primaryCta: { label: "Enquire About Hourly Kayaking", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["1, 2 or 3 hours", "You choose"] },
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
    title: "As much water as",
    accent: "your morning allows",
    lead:
      "Not everyone has a fixed two hours to give the backwaters, and not everyone wants to stop after two. Hourly kayaking is the flexible version: pick a length between one and three hours, and the route is planned around it rather than cut short at the end of it.",
    paragraphs: [
      "An hour is a real trip, not a taster — enough to get off the main channel, into the shaded village canals, and back. Two hours reaches the open water of Vembanad Lake and leaves time for tea on the bank. Three takes you through to the quieter island channels, where you will likely not pass another boat carrying visitors.",
      "Everything else is the same whichever length you choose: a fitted life jacket, a safety briefing, calm sheltered water, and a route picked for the conditions on the day. If you get out there and want longer, tell the team at the launch point — we will extend it if the water and the light allow.",
    ],
    pullQuote:
      "The best thing about paddling by the hour is that nothing is wasted. A single hour on still water at six in the morning still counts as a morning well spent.",
    image: {
      src: "/images/country-boat/country-boat-02.jpg",
      alt: "A narrow canal lined with coconut trees in the Alappuzha backwaters",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-08.jpg",
      alt: "A palm-lined canal in the Kerala backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "Yours to set",
    title: "Choose Your",
    accent: "Distance",
  },
  sessions: [
    {
      id: "one-hour",
      label: "One hour",
      time: "The village canals",
      heading: "Off the main channel, and back",
      description:
        "A single hour is enough to leave the open channel behind and spend most of the time in the shaded canals, where the water goes flat and the palms close in overhead.",
      image: {
        src: "/images/country-boat/country-boat-03.jpg",
        alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
      },
      moments: [
        {
          id: "briefing",
          marker: "0:00",
          title: "Jackets and briefing",
          description:
            "A short safety briefing at the launch point, then straight onto the water.",
        },
        {
          id: "canals",
          marker: "0:15",
          title: "Into the canals",
          description:
            "The first turn off the channel, into narrow waterways with homes and nets along the bank.",
        },
        {
          id: "turn",
          marker: "0:35",
          title: "The turn",
          description: "A loop through the village channels with the light at its best.",
        },
        {
          id: "back",
          marker: "1:00",
          title: "Back at the launch",
          description: "In again before the heat, or before the light goes, depending on your window.",
        },
      ],
    },
    {
      id: "two-hours",
      label: "Two hours",
      time: "Out to the open lake",
      heading: "Canals, open water, and tea",
      description:
        "Two hours is the length most guests pick. It reaches the wide stretches of Vembanad Lake, leaves room for a stop on the bank, and still gets you back inside the good light.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
      },
      moments: [
        {
          id: "canals",
          marker: "0:20",
          title: "Through the village",
          description: "The canal route past Kainakary, with the village going about its day.",
        },
        {
          id: "open",
          marker: "1:00",
          title: "Out onto the lake",
          description:
            "The canal widens and the far bank drops back to a thin green line in the distance.",
        },
        {
          id: "tea",
          marker: "1:30",
          title: "Tea on the bank",
          description: "Pull in for hot tea or coffee and a snack before turning for home.",
        },
        {
          id: "back",
          marker: "2:00",
          title: "The paddle back",
          description: "An easy return through the canals, mostly downwind at these hours.",
        },
      ],
    },
    {
      id: "three-hours",
      label: "Three hours",
      time: "The island channels",
      heading: "Far enough to lose the boats",
      description:
        "Three hours gets past the usual loop entirely, into the island channels where the only traffic is the ferry and the people who live there. The right choice if you have paddled before, or if you simply do not want to turn around.",
      image: {
        src: "/images/kayaking/kayaking-11.jpg",
        alt: "Quiet backwater islands near Alappuzha",
      },
      moments: [
        {
          id: "out",
          marker: "0:30",
          title: "Straight out",
          description: "A quicker start through the near canals to buy time further out.",
        },
        {
          id: "islands",
          marker: "1:15",
          title: "Into the island channels",
          description:
            "Beyond the usual route, where the canals narrow again between the paddy islands.",
        },
        {
          id: "tea",
          marker: "2:00",
          title: "A longer stop",
          description: "Tea, a snack, and long enough on the bank to actually rest your arms.",
        },
        {
          id: "return",
          marker: "3:00",
          title: "The long way back",
          description: "A different channel home, so the second half is not a repeat of the first.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the water",
    title: "What an Hour",
    accent: "Still Buys You",
  },
  highlights: [
    {
      id: "flexible",
      number: "01",
      title: "A length that fits your day",
      description:
        "Arriving on the afternoon train, or leaving on the morning one? An hour on the water either side of it is entirely possible, and worth doing.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Everyday village life beside the Kerala backwaters",
      },
    },
    {
      id: "beginner",
      number: "02",
      title: "No experience asked for",
      description:
        "Sheltered water, a proper briefing, a fitted jacket and a route chosen for the conditions. Most of our guests have never held a paddle before.",
      image: {
        src: "/images/kayaking/kayaking-10.jpg",
        alt: "Three kayaks travelling together through a shaded backwater canal",
      },
    },
    {
      id: "light",
      number: "03",
      title: "Both the good windows",
      description:
        "Hourly paddles run in the same two windows as everything else — early morning and late afternoon — because those are the hours the backwaters are worth being on.",
      image: {
        src: "/images/kayaking/kayaking-05.jpg",
        alt: "The Alappuzha backwaters at sunset",
      },
    },
    {
      id: "extend",
      number: "04",
      title: "Extendable on the day",
      description:
        "Book one hour and ask for another when you are out there. If the water and the light allow it, we will extend rather than call you in.",
      image: {
        src: "/images/shikara/shikara-02.jpg",
        alt: "Panoramic view of the Alappuzha backwaters",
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
      "A route planned around the hours you book",
      "Village canal route through Kainakary",
      "Tea or coffee on the bank, on paddles of two hours or more",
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
      id: "how-long",
      question: "How long should we book?",
      answer:
        "One hour if your day is tight, two if you want the open lake and a stop for tea, three if you have paddled before or simply want to be out there. Two is what most guests choose.",
    },
    {
      id: "experience-needed",
      question: "Do I need any kayaking experience?",
      answer:
        "No. The water is calm and sheltered, you get a full briefing, and the route is set to the conditions on the day. Tell us if nobody in your group has paddled and we will plan accordingly.",
    },
    {
      id: "fitness",
      question: "How hard is the paddling?",
      answer:
        "Gentler than it looks. There is no current to fight in the canals, and the routes are planned so the return leg is the easier half. An hour asks very little of you.",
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
        "Yes. Infant seats are available and children paddle with an adult — and the one-hour option often suits families best. Let us know ages when you enquire.",
    },
    {
      id: "difference",
      question: "How is this different from the sunrise and sunset paddle?",
      answer:
        "The sunrise and sunset paddle is a fixed two-hour trip built around the light. Hourly kayaking is the same water with the length left open, so you can take one hour or three.",
    },
  ],
  cta: {
    title: "An hour is enough.",
    accent: "Three is better.",
    description:
      "Tell us how long you want on the water, which window suits you and how many of you are paddling. We will plan the route to match.",
    primaryCta: { label: "Enquire About Hourly Kayaking", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See the Sunrise & Sunset Paddle", href: "/experiences/sunrise-sunset-kayaking" },
  },
};

export default hourlyKayaking;

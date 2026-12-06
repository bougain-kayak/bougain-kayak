import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import {
  buyYourOwnMeals,
  dayTripCancellation,
  noAlcoholOnTheWater,
  waterTripInfo,
} from "./shared";

const shikaraBoatRide: ExperienceDetail = {
  slug: "shikara-boat-ride",
  experienceId: "shikara-boat-ride",
  metaTitle: "Shikara Boat Cruise in Alleppey Backwaters",
  metaDescription:
    "A motorised Shikara boat cruise from Rajiv Jetty in Alappuzha — from one to eight hours through narrow canals and Vembanad Lake, with tea or coffee on board.",
  metaImage: {
    url: "/images/shikara/shikara-01.jpg",
    width: 1078,
    height: 1461,
    alt: "A canopied shikara boat moving across still backwater",
  },
  hero: {
    eyebrow: "Boat Rides · Alappuzha Backwaters",
    headingLines: ["Shikara Cruise on"],
    headingAccent: "Vembanad Lake",
    tagline:
      "One hour or eight, decided by you — a low, canopied shikara that reaches the canals the big boats cannot.",
    image: {
      src: "/images/shikara/shikara-01.jpg",
      alt: "A canopied shikara boat moving across still backwater",
    },
    primaryCta: { label: "Enquire About a Shikara Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["1 to 8 hours", "You choose"] },
    { id: "time", icon: "time", label: "Start times", values: ["6:00 AM onwards"] },
    { id: "pickup", icon: "pickup", label: "Pick-up", values: ["Offered on request"] },
    {
      id: "languages",
      icon: "languages",
      label: "Spoken",
      values: ["English · Malayalam", "Hindi · Tamil"],
    },
  ],
  overview: {
    eyebrow: "The cruise",
    title: "A boat built for",
    accent: "looking, not rushing",
    lead:
      "Shikara cruises leave from Rajiv Jetty in Alappuzha and run for as long as you want them to — a minimum of one hour, and up to seven or eight. You set the length, and with it the budget; we plan the route and the places it reaches around the time you have.",
    paragraphs: [
      "A shikara sits low and narrow under a canopy, with a small motor and open sides. That shape is the whole advantage: it is comfortable enough to spend a morning in, shaded through the middle of the day, and small enough to turn off the main channel into the narrow canals where houseboats cannot follow.",
      "A short cruise covers the canals nearest town and the first stretch of open water. Give it longer and the route opens up: deeper into the village waterways, out across Vembanad Lake, and far enough that the only other boats you see belong to the people who live there.",
    ],
    pullQuote:
      "The shikara is the compromise that is not really a compromise — the reach of a small boat, with a roof over your head and somewhere comfortable to sit.",
    image: {
      src: "/images/country-boat/country-boat-02.jpg",
      alt: "A narrow canal lined with coconut trees in the Alappuzha backwaters",
    },
    insetImage: {
      src: "/images/houseboat/houseboat-1.jpg",
      alt: "The open expanse of Vembanad Lake",
    },
  },
  sessionsIntro: {
    eyebrow: "Yours to set",
    title: "Choose Your",
    accent: "Length",
  },
  sessions: [
    {
      id: "short",
      label: "Short cruise",
      time: "1 – 2 hours",
      heading: "The canals nearest town",
      description:
        "The right choice if you have an afternoon rather than a day. A short cruise still gets you off the main channel and into the shaded canals, and still ends with tea on board.",
      image: {
        src: "/images/country-boat/country-boat-03.jpg",
        alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
      },
      moments: [
        {
          id: "jetty",
          marker: "Start",
          title: "Rajiv Jetty",
          description:
            "Board at the jetty in Alappuzha, life jackets on, and straight out along the main channel.",
        },
        {
          id: "canals",
          marker: "+20 min",
          title: "Into the canals",
          description:
            "The boat turns off into narrow waterways where the palms close over and the water goes flat.",
        },
        {
          id: "village",
          marker: "+50 min",
          title: "Village waterfront",
          description:
            "Past homes on the bank, fishing nets, and the ferry jetties the village actually uses.",
        },
        {
          id: "tea",
          marker: "Return",
          title: "Tea on board",
          description: "Tea or coffee on the way back in, with the canopy down if the sun is high.",
        },
      ],
    },
    {
      id: "long",
      label: "Long cruise",
      time: "4 – 8 hours",
      heading: "Out across the open lake",
      description:
        "With half a day or more, the route stops being a loop near town and becomes a proper journey — the far village waterways, the width of Vembanad Lake, and a lunch stop wherever you like the look of.",
      image: {
        src: "/images/shikara/shikara-02.jpg",
        alt: "Panoramic view of the Alappuzha backwaters",
      },
      moments: [
        {
          id: "early",
          marker: "06:00",
          title: "An early start",
          description:
            "Leaving at six buys you the flattest water, the best birdlife and two hours before the heat.",
        },
        {
          id: "deep-canals",
          marker: "Morning",
          title: "The deeper waterways",
          description:
            "Beyond the usual loop into the island canals around Kainakary, where the channels narrow again.",
        },
        {
          id: "lunch",
          marker: "Midday",
          title: "A stop for lunch",
          description:
            "Pull in at a village eatery for Kerala food, bought at your own expense wherever you fancy stopping.",
        },
        {
          id: "lake",
          marker: "Afternoon",
          title: "Open water",
          description:
            "Out onto the wide stretches of Vembanad Lake, where the far bank becomes a thin green line.",
        },
        {
          id: "golden",
          marker: "Evening",
          title: "The light turns",
          description:
            "Time the return for late afternoon and the whole lake goes copper on the way back to the jetty.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the water",
    title: "What the Shikara",
    accent: "Reaches",
  },
  highlights: [
    {
      id: "canals",
      number: "01",
      title: "Canals too narrow for houseboats",
      description:
        "The shikara's size is the point. It turns into channels where coconut palms meet overhead and a kettuvallam simply cannot follow.",
      image: {
        src: "/images/kayaking/kayaking-08.jpg",
        alt: "A palm-lined canal in the Kerala backwaters",
      },
    },
    {
      id: "village",
      number: "02",
      title: "Village life at eye level",
      description:
        "Sitting low and open-sided puts you level with the bank: laundry at the steps, nets being mended, children off the jetties, toddy shops under the trees.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Everyday village life beside the Kerala backwaters",
      },
    },
    {
      id: "lake",
      number: "03",
      title: "The width of Vembanad",
      description:
        "Give the cruise a few hours and it crosses out of the canals onto open lake — the view that makes it obvious why Alappuzha is called the Venice of the East.",
      image: {
        src: "/images/kayaking/kayaking-11.jpg",
        alt: "Quiet backwater islands near Alappuzha",
      },
    },
    {
      id: "flexible",
      number: "04",
      title: "A cruise priced by the hour",
      description:
        "Because you set the duration, you set the cost. Start at one hour and extend on the day if the backwaters have got hold of you — we will tell you honestly what each extra hour adds.",
      image: {
        src: "/images/kayaking/kayaking-10.jpg",
        alt: "Three kayaks travelling together through a shaded backwater canal",
      },
    },
  ],
  inclusions: {
    eyebrow: "The detail",
    title: "What's Included,",
    accent: "and what isn't",
    includedLabel: "Included",
    included: [
      "Cruise in a motorised shikara boat",
      "Safety gear and life jackets",
      "A route planned around the hours you book",
      "Village-life waterways around Kainakary",
      "Tea or coffee on board",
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
    addressLabel: "Start and finish",
    address: "Rajiv Jetty, Alappuzha, Kerala",
    pickupLabel: "Pick-up",
    pickup:
      "Pick-up is offered. Tell us where you are staying when you enquire and we will arrange the ride to the jetty and back.",
    infoLabel: "Good to know",
    info: waterTripInfo,
    cancellationLabel: "Cancellation",
    cancellation: dayTripCancellation,
  },
  notesIntro: {
    eyebrow: "Before you board",
    title: "Questions,",
    accent: "answered",
  },
  notes: [
    {
      id: "how-long",
      question: "How many hours should we book?",
      answer:
        "Two hours is enough to get properly off the main channel. Four opens up the island canals, and six or more lets you cross the open lake and stop for lunch. Tell us what time you have and we will tell you honestly what it buys.",
    },
    {
      id: "shikara-vs-houseboat",
      question: "How is this different from a houseboat cruise?",
      answer:
        "A shikara is smaller, cheaper by the hour, and reaches canals a houseboat cannot enter. A houseboat gives you a deck, a kitchen and rooms. If you want to see more waterways, take the shikara; if you want to live on the water, take the houseboat.",
    },
    {
      id: "best-time",
      question: "What is the best time of day to go?",
      answer:
        "Six in the morning for flat water and birdlife, or late afternoon for the light. The middle of the day is still comfortable under the canopy, and it is when the canals are quietest of all.",
    },
    {
      id: "food",
      question: "Is food included?",
      answer:
        "Tea or coffee is. Meals are not — on a longer cruise the boat can pull in at a village eatery so you can buy Kerala breakfast or lunch at your own expense.",
    },
    {
      id: "children",
      question: "Can children come along?",
      answer:
        "Yes. Infant seats are available and the canopy means there is shade for the whole trip. Let us know ages when you enquire.",
    },
    {
      id: "guide",
      question: "Should we take a guide?",
      answer:
        "A guide is optional, at additional cost. On a long cruise it changes the trip — toddy tapping, the fishing techniques and the paddy system all make much more sense explained. On a one-hour cruise it matters less.",
    },
  ],
  cta: {
    title: "An hour, or a whole day.",
    accent: "The lake either way.",
    description:
      "Tell us how long you want on the water, what time of day suits you and how many of you there are. We will plan the route and quote the hours.",
    primaryCta: { label: "Enquire About a Shikara Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default shikaraBoatRide;

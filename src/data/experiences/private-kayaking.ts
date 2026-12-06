import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import {
  buyYourOwnMeals,
  dayTripCancellation,
  noAlcoholOnTheWater,
  waterTripInfo,
} from "./shared";

const privateKayaking: ExperienceDetail = {
  slug: "private-kayaking",
  experienceId: "private-kayaking",
  metaTitle: "Private Guided Kayaking in Alleppey",
  metaDescription:
    "A private guided kayak trip through the quieter canals of Alappuzha — your group only, your pace and your route, with safety gear, briefing and tea included.",
  metaImage: {
    url: "/images/kayaking/kayaking-08.jpg",
    width: 960,
    height: 1280,
    alt: "A quiet palm-lined canal suited to private kayaking",
  },
  hero: {
    eyebrow: "Kayaking · Alappuzha Backwaters",
    headingLines: ["Private"],
    headingAccent: "Kayaking",
    tagline:
      "Your group, your pace, and the channels that almost nobody paddles — a backwater morning arranged entirely around you.",
    image: {
      src: "/images/kayaking/kayaking-08.jpg",
      alt: "A quiet palm-lined canal suited to private kayaking",
    },
    primaryCta: { label: "Enquire About a Private Paddle", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["1 to 3 hours", "You choose"] },
    {
      id: "time",
      icon: "time",
      label: "Start times",
      values: ["6:00 AM – 8:00 AM", "4:30 PM – 6:30 PM"],
    },
    { id: "guests", icon: "guests", label: "Group", values: ["Your party only"] },
    { id: "pickup", icon: "pickup", label: "Pick-up", values: ["Offered on request"] },
  ],
  overview: {
    eyebrow: "The paddle",
    title: "The backwaters,",
    accent: "to yourselves",
    lead:
      "A private paddle is the same water with everything else taken out of it. No other group, no shared pace, no waiting at the turns. We choose the quieter channels, away from the usual route, and the trip runs at whatever speed your party actually wants to go.",
    paragraphs: [
      "That matters more than it sounds. On a shared paddle the route is a compromise between the fastest and the slowest boat. On a private one you can sit still in the middle of a canal for ten minutes because there is a kingfisher working the far bank, or push on hard to reach the open lake before the light turns — and nobody is waiting on either decision.",
      "It suits couples who want the quiet, photographers who need to stop when the light asks them to, families setting their own pace, and anyone who would simply rather not share. Tell us how long you want, what you most want to see, and we will build the route around it.",
    ],
    pullQuote:
      "The backwaters reward waiting, and waiting is the one thing a shared route cannot give you.",
    image: {
      src: "/images/kayaking/kayaking-11.jpg",
      alt: "Quiet backwater islands near Alappuzha",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-07.jpg",
      alt: "A kayaker paddling through calm Kerala backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "Built around you",
    title: "How a Private Paddle",
    accent: "works",
  },
  sessions: [
    {
      id: "private",
      label: "Private paddle",
      time: "1 – 3 hours, your window",
      heading: "A route planned the evening before",
      description:
        "Nothing about a private trip is off a template. We talk first about what you want from it — quiet, birds, village, photographs, distance — and the route, the length and the start time all follow from that answer.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow canal lined with coconut trees in the Alappuzha backwaters",
      },
      moments: [
        {
          id: "plan",
          marker: "Before",
          title: "We agree the route",
          description:
            "A short conversation when you book: how long, what you want to see, and how hard you want to work.",
        },
        {
          id: "briefing",
          marker: "Start",
          title: "Briefing, just for you",
          description:
            "Jackets fitted, briefing pitched at your group's experience rather than a crowd's.",
        },
        {
          id: "quiet-channels",
          marker: "Out",
          title: "The quieter channels",
          description:
            "Away from the main route, into the canals where the only other boats belong to the village.",
        },
        {
          id: "stop",
          marker: "Anywhere",
          title: "Stop as long as you like",
          description:
            "Drift, photograph, swap boats, sit still. There is no second group waiting at the next turn.",
        },
        {
          id: "tea",
          marker: "Return",
          title: "Tea on the bank",
          description: "Hot tea or coffee and a snack, then back at the pace you set.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the water",
    title: "What Going Private",
    accent: "Changes",
  },
  highlights: [
    {
      id: "pace",
      number: "01",
      title: "Your pace, not the group's",
      description:
        "Stop where you want, for as long as you want. No regrouping at the turns, nobody rushing the slow boat, and no route decided by the average of eight strangers.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "The open expanse of the Alappuzha backwaters",
      },
    },
    {
      id: "quiet",
      number: "02",
      title: "The channels off the route",
      description:
        "Private trips go where a group cannot be managed — narrower canals, quieter islands, and village waterways that only work when there are two or three boats rather than ten.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Everyday village life beside the Kerala backwaters",
      },
    },
    {
      id: "photography",
      number: "03",
      title: "Time for photographs",
      description:
        "The light on the backwaters changes by the minute, and the good frames need waiting for. Bring a camera or your own drone — the trip can be built around the light rather than the clock.",
      image: {
        src: "/images/country-boat/country-boat-03.jpg",
        alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
      },
    },
    {
      id: "occasions",
      number: "04",
      title: "Right for couples and families",
      description:
        "A honeymoon morning, a family with children paddling for the first time, or two friends who want to talk the whole way round — all of them work better without an audience.",
      image: {
        src: "/images/kayaking/kayaking-05.jpg",
        alt: "The Alappuzha backwaters at sunset",
      },
    },
  ],
  inclusions: {
    eyebrow: "The detail",
    title: "What's Included,",
    accent: "and what isn't",
    includedLabel: "Included",
    included: [
      "Private use of the kayaks and the route — your party only",
      "Kayak, paddle and a fitted life jacket for each guest",
      "Safety briefing before you push off",
      "A route planned with you, through the quieter channels",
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
      "Pick-up is offered. Tell us where you are staying when you enquire and we will arrange the ride to the launch point at a time that suits your route.",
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
      id: "group-size",
      question: "How many of us can go out privately?",
      answer:
        "Anything from two people upwards. Beyond about eight boats a trip stops being able to move as one group, so tell us your numbers and we will be honest about where the limit sits for the route you want.",
    },
    {
      id: "cost",
      question: "How much more does private cost?",
      answer:
        "More than a shared paddle, and the difference depends on your group size and the length you choose. We will quote it plainly when you enquire, with the optional guide priced separately.",
    },
    {
      id: "experience-needed",
      question: "Do we need experience?",
      answer:
        "No. In fact a private trip is often the better choice for complete beginners, because the briefing and the pace are set for your group alone rather than for a mixed one.",
    },
    {
      id: "route",
      question: "Can we ask for a specific route?",
      answer:
        "Yes, and we would rather you did. Birds, village life, open water, photographs, or simply the quietest canal we can find — tell us the priority and the route follows it.",
    },
    {
      id: "guide",
      question: "Is a guide worth it on a private trip?",
      answer:
        "Often, yes. A guide is optional at additional cost, and on a private paddle you get the whole of their attention — the birdlife, the paddy system and the village all open up considerably.",
    },
    {
      id: "weather",
      question: "What happens if it rains?",
      answer:
        "Light rain is part of the backwaters, and we hand out disposable rain covers through the monsoon. If conditions turn genuinely unsafe we will move your slot or refund it.",
    },
  ],
  cta: {
    title: "The same water.",
    accent: "Nobody else on it.",
    description:
      "Tell us how many of you there are, how long you want, and what you most want from the paddle. We will plan the route and quote it.",
    primaryCta: { label: "Enquire About a Private Paddle", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default privateKayaking;

import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";

const stays: ExperienceDetail = {
  slug: "stays",
  experienceId: "stays",
  metaTitle: "Lake-View & Beach-View Stays in Alleppey",
  metaDescription:
    "Comfortable lake-view and beach-view stays in Alappuzha, within easy reach of Bougain Kayak's launch points for early morning kayaking and backwater boat tours.",
  metaImage: {
    url: "/images/stays/stays-11.jpg",
    width: 1280,
    height: 854,
    alt: "A bright, comfortable bedroom at an Alappuzha stay",
  },
  hero: {
    eyebrow: "Accommodation · Alappuzha",
    headingLines: ["Lake View &"],
    headingAccent: "Beach View Stays",
    tagline:
      "Somewhere to come back to between journeys on the water, close enough to the launch point to make a six o'clock start painless.",
    image: {
      src: "/images/stays/stays-11.jpg",
      alt: "A bright, comfortable bedroom at an Alappuzha stay",
    },
    primaryCta: { label: "Enquire About a Stay", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "check-in", icon: "checkIn", label: "Check in", values: ["12:00 PM"] },
    { id: "check-out", icon: "checkOut", label: "Check out", values: ["11:00 AM"] },
    { id: "views", icon: "stay", label: "Views", values: ["Lake view", "Beach view"] },
    { id: "location", icon: "route", label: "Location", values: ["Alappuzha, Kerala"] },
  ],
  overview: {
    eyebrow: "The stay",
    title: "A base, not",
    accent: "an afterthought",
    lead:
      "Most of what we do happens between half past four and half past six, or between six and eight in the morning. Both of those are much easier if you are already here. Our stays exist for that reason: a comfortable, quiet base within reach of the water, so the good hours do not cost you a drive.",
    paragraphs: [
      "There are two kinds. A lake-view stay puts you on the backwaters themselves — the view from the balcony is the same water you paddle, and the launch point is minutes away. A beach-view stay sits out towards the Arabian Sea, which is the better choice if you want the sunset over open water and a walk on the sand at the end of the day.",
      "Both are chosen for being quiet rather than large, and for being close to the routes. Tell us which nights you need and which view you would prefer, and we will confirm what is actually available for your dates before you pay anything — including whether the stay pairs with a houseboat night or a sunrise paddle the following morning.",
    ],
    pullQuote:
      "The backwaters are at their best twice a day, twelve hours apart. Staying here is simply the easiest way to be present for both of them.",
    image: {
      src: "/images/kayaking/kayaking-13.jpg",
      alt: "Everyday village life beside the Kerala backwaters",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-08.jpg",
      alt: "A palm-lined canal in the Kerala backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "Two outlooks",
    title: "Choose Your",
    accent: "View",
  },
  sessions: [
    {
      id: "lake-view",
      label: "Lake view",
      time: "On the backwaters",
      heading: "Waking up on the water",
      description:
        "A lake-view stay looks straight out at the backwaters. You see the first country boats go out before you have had coffee, and the launch point for the morning paddle is a short walk rather than a drive.",
      image: {
        src: "/images/shikara/shikara-02.jpg",
        alt: "A waterfront view across the Alappuzha backwaters",
      },
      moments: [
        {
          id: "morning",
          marker: "Morning",
          title: "The water, from the balcony",
          description:
            "Mist on the lake, egrets in the shallows, and ferries starting their first runs.",
        },
        {
          id: "close",
          marker: "Minutes",
          title: "Close to the launch point",
          description:
            "Near enough that a six o'clock kayak or a noon houseboat boarding needs no planning.",
        },
        {
          id: "evening",
          marker: "Evening",
          title: "Sunset over the lake",
          description:
            "The same gold hour the boats go out for, watched from a chair instead of a kayak.",
        },
        {
          id: "quiet",
          marker: "Night",
          title: "Backwater quiet",
          description: "Frogs in the paddy and water against the bank. Very little else.",
        },
      ],
    },
    {
      id: "beach-view",
      label: "Beach view",
      time: "Towards the sea",
      heading: "The coast side of Alappuzha",
      description:
        "A beach-view stay faces the Arabian Sea instead. It is the better half of town for a long evening walk, an open-horizon sunset, and sea air after a day spent on fresh water.",
      image: {
        src: "/images/stays/stays-28.jpg",
        alt: "The porch and garden of a cottage-style stay in Alappuzha",
      },
      moments: [
        {
          id: "beach",
          marker: "Afternoon",
          title: "The sand, and the pier",
          description:
            "Alappuzha beach and its old pier are a short walk, and busiest in the best way at dusk.",
        },
        {
          id: "sunset",
          marker: "Evening",
          title: "An open-horizon sunset",
          description:
            "Nothing between you and the sea, which the backwaters cannot quite offer.",
        },
        {
          id: "food",
          marker: "Night",
          title: "Fish, cooked locally",
          description:
            "The coast side of town is where to eat — the day's catch, handled simply.",
        },
        {
          id: "transfer",
          marker: "Morning",
          title: "Still close to the water",
          description:
            "The backwater launch points remain an easy run, so a sunrise paddle is still on.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "Why stay",
    title: "What a Night Here",
    accent: "Makes Possible",
  },
  highlights: [
    {
      id: "early-starts",
      number: "01",
      title: "Six o'clock starts, without the drive",
      description:
        "The best paddling window opens at six in the morning. Staying nearby is the difference between being on the water for it and reading about it.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow canal lined with coconut trees in Alappuzha",
      },
    },
    {
      id: "both-windows",
      number: "02",
      title: "Both ends of the day",
      description:
        "A sunset village boat tour and a sunrise kayak are twelve hours apart. One night in between is all it takes to do both properly.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
      },
    },
    {
      id: "slow-days",
      number: "03",
      title: "Room for a slow day",
      description:
        "Kuttanad rewards unplanned time — a cycle along the bunds, a ferry you did not intend to take, a long lunch. A base makes that possible instead of theoretical.",
      image: {
        src: "/images/kayaking/kayaking-10.jpg",
        alt: "Three kayaks travelling together through a shaded backwater canal",
      },
    },
    {
      id: "pairs",
      number: "04",
      title: "Pairs with everything else",
      description:
        "Add a houseboat night, a shikara cruise or a sunrise paddle and the stay slots in around it. Tell us what you want to do and we will sequence the nights.",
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
      "A room with a lake view or a beach view, depending on what you choose",
      "Attached washroom",
      "Help sequencing your nights around the kayaking and boat routes",
      "Local directions, ferry times and honest advice on what is worth your day",
      "Luggage held on check-out day, if you are paddling before you travel",
    ],
    excludedLabel: "Not included",
    excluded: [
      "Meals, unless they are part of a package you have booked with the stay.",
      "Transport, pick-up and drop-off, which we will quote separately.",
      "Boat trips and kayaking, which are booked as separate experiences.",
    ],
  },
  meeting: {
    eyebrow: "Getting there",
    title: "Where You",
    accent: "Stay",
    addressLabel: "Location",
    address: "Alappuzha, Kerala — property confirmed with your booking",
    pickupLabel: "Transport",
    pickup:
      "Transport is not included. Alappuzha is on the main rail and bus routes and autos run everywhere locally; if you would rather we arranged a car, tell us and we will quote it.",
    infoLabel: "Good to know",
    info: [
      "Confirmation is sent at the time of booking",
      "Check in 12:00 PM, check out 11:00 AM",
      "Lake-view and beach-view options, subject to availability",
      "Tell us about any dietary requirements when you book",
      "Close to public transport",
      "Suitable for most travellers",
    ],
    cancellationLabel: "Cancellation",
    cancellation: [
      "Each property sets its own cancellation window, which we will confirm in writing before you pay.",
      "Experiences booked alongside the stay keep their own policy — 24 hours for the paddling and boat trips.",
    ],
  },
  notesIntro: {
    eyebrow: "Before you book",
    title: "Questions,",
    accent: "answered",
  },
  notes: [
    {
      id: "which-view",
      question: "Lake view or beach view — which should we choose?",
      answer:
        "Lake view if the backwaters are the point of the trip and you want early starts to be effortless. Beach view if you want an open-horizon sunset, a walk on the sand and the coast side of town for dinner.",
    },
    {
      id: "rates",
      question: "What does a night cost?",
      answer:
        "It depends on the property, the view and the season, so we quote it rather than publish it. Tell us your dates and we will come back with what is available and what each option costs.",
    },
    {
      id: "with-experiences",
      question: "Can you book the stay with the kayaking or a houseboat?",
      answer:
        "Yes, and that is usually the better way to do it. A night here pairs naturally with a sunset village boat tour and a sunrise paddle the next morning; tell us what you want to do and we will sequence it for you.",
    },
    {
      id: "food",
      question: "Are meals included?",
      answer:
        "Not by default. Meals come with the packages and the houseboat cruises rather than with a room on its own, but we will point you at where to eat locally — which in Alappuzha is most of the pleasure.",
    },
    {
      id: "families",
      question: "Does it work for families?",
      answer:
        "Yes. Tell us ages and numbers when you enquire and we will match the room, and suggest which of the water experiences will suit the youngest in the group.",
    },
    {
      id: "how-long",
      question: "How many nights should we stay?",
      answer:
        "One night is enough to catch a sunset and a sunrise on the water. Two lets you add a houseboat cruise or a long shikara day without rushing any of it.",
    },
  ],
  cta: {
    title: "Stay the night.",
    accent: "Catch both good hours.",
    description:
      "Tell us your dates, how many of you there are, whether you would prefer a lake view or a beach view, and what you would like to do on the water.",
    primaryCta: { label: "Enquire About a Stay", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default stays;

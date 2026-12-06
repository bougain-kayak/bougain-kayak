import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import { houseboatCancellation, houseboatInfo } from "./shared";

const houseboatOvernight: ExperienceDetail = {
  slug: "houseboat-overnight",
  experienceId: "houseboat-overnight",
  metaTitle: "Overnight Houseboat Stay in Alleppey",
  metaDescription:
    "A private overnight kettuvallam houseboat cruise in Alappuzha from 12:00 PM to 9:00 AM, including Kerala lunch, dinner, breakfast and private rooms with attached washrooms.",
  metaImage: {
    url: "/images/houseboat/houseboat-02.jpg",
    width: 1600,
    height: 1066,
    alt: "A houseboat dining salon, table set beneath an arched wooden ceiling overlooking the backwaters",
  },
  hero: {
    eyebrow: "Houseboat · Alappuzha Backwaters",
    headingLines: ["A Night on the"],
    headingAccent: "Backwaters",
    tagline:
      "Moored in open water with the lamps on and the lake gone black — the part of Alappuzha that day visitors never get to see.",
    image: {
      src: "/images/houseboat/houseboat-02.jpg",
      alt: "A houseboat dining salon, table set beneath an arched wooden ceiling overlooking the backwaters",
    },
    primaryCta: { label: "Enquire About the Overnight Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "check-in", icon: "checkIn", label: "Check in", values: ["12:00 PM, arrival day"] },
    { id: "check-out", icon: "checkOut", label: "Check out", values: ["9:00 AM, next day"] },
    {
      id: "meals",
      icon: "meals",
      label: "On board",
      values: ["Lunch · Dinner", "Breakfast · Tea & snacks"],
    },
    {
      id: "categories",
      icon: "stay",
      label: "Boat categories",
      values: ["Deluxe · Premium", "Luxury"],
    },
  ],
  overview: {
    eyebrow: "The cruise",
    title: "The backwaters,",
    accent: "after dark",
    lead:
      "An overnight cruise gives you the whole arc of a backwater day: the bright, busy afternoon on the water, the long gold hour before sunset, a night moored in open water, and a morning that belongs almost entirely to the birds.",
    paragraphs: [
      "You board at noon and cruise through the afternoon — canals, paddy fields, village waterfronts — with lunch served on the deck as you go. By late afternoon the crew finds a mooring on quiet water, and that is where the boat stays for the night. Dinner comes out of the galley; after that there is nothing to do but sit on the deck in the dark and listen.",
      "Each boat has private rooms with attached washrooms, so the night is genuinely comfortable rather than an endurance test. Breakfast is served before a short cruise back, and you step off at nine. Choose Deluxe, Premium or Luxury when you enquire; air conditioning varies by category, and we will tell you exactly what your boat has.",
    ],
    pullQuote:
      "Boats are not allowed to cruise the backwaters after dark, which is the whole point: you spend the night moored in silence, in the middle of the water.",
    image: {
      src: "/images/houseboat/houseboat-04.jpg",
      alt: "The quiet deck of a houseboat, with another boat passing on the lake beyond",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-05.jpg",
      alt: "The Alappuzha backwaters at sunset",
    },
  },
  sessionsIntro: {
    eyebrow: "Noon to nine",
    title: "The Two Halves of",
    accent: "an overnight",
  },
  sessions: [
    {
      id: "afternoon",
      label: "Afternoon & evening",
      time: "12:00 PM – 10:00 PM",
      heading: "Cruising, then mooring for the night",
      description:
        "The first half is all movement: open lake, narrow canals, lunch on the deck and tea as the heat goes out of the day. Then the crew finds quiet water, ties up, and the evening slows right down.",
      image: {
        src: "/images/country-boat/country-boat-03.jpg",
        alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
      },
      moments: [
        {
          id: "board",
          marker: "12:00",
          title: "Board and cast off",
          description:
            "Check in at the jetty with a welcome drink, then straight out into the main channel.",
        },
        {
          id: "lunch",
          marker: "13:00",
          title: "Lunch on the deck",
          description:
            "Kerala rice, curry and vegetables, cooked in the galley while the boat keeps moving.",
        },
        {
          id: "canals",
          marker: "15:00",
          title: "Canals and villages",
          description:
            "Off the open water into shaded channels, past paddy bunds, toddy shops and fishing nets.",
        },
        {
          id: "mooring",
          marker: "17:30",
          title: "Sunset, and a mooring",
          description:
            "The crew ties up on quiet open water as the lake turns copper. Tea, snacks, and nothing left to do.",
        },
        {
          id: "dinner",
          marker: "20:00",
          title: "Dinner, then the dark",
          description:
            "Dinner on board, then the deck — lamps on the water, frogs in the paddy, and no engine anywhere.",
        },
      ],
    },
    {
      id: "morning",
      label: "Night & morning",
      time: "10:00 PM – 9:00 AM",
      heading: "The quietest hours on the lake",
      description:
        "Overnight the boat stays moored, which means you wake up where the water is widest and emptiest. Dawn on a moored houseboat is the closest the backwaters come to silence.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
      },
      moments: [
        {
          id: "night",
          marker: "Night",
          title: "A private room, on the water",
          description:
            "Rooms have attached washrooms, and a fan or air conditioning depending on the category you choose.",
        },
        {
          id: "dawn",
          marker: "06:00",
          title: "First light",
          description:
            "Mist on the lake, egrets working the shallows, and the first country boats out before anyone else.",
        },
        {
          id: "breakfast",
          marker: "07:30",
          title: "Breakfast aboard",
          description:
            "Kerala breakfast on the front deck — appam, puttu or dosa with coffee, while still moored.",
        },
        {
          id: "cruise-back",
          marker: "08:15",
          title: "The cruise back",
          description:
            "A last stretch of open water and canal on the way to the jetty, with the light still soft.",
        },
        {
          id: "check-out",
          marker: "09:00",
          title: "Check out",
          description:
            "Step off at the jetty, where your drop-off is waiting if you arranged one.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the cruise",
    title: "What the Night",
    accent: "Gives You",
  },
  highlights: [
    {
      id: "silence",
      number: "01",
      title: "A night moored in open water",
      description:
        "No engine, no road, no other boats moving. Just water against the hull, the paddy fields ticking over and a sky with nothing in the way of it.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Evening beside the Kerala backwaters",
      },
    },
    {
      id: "rooms",
      number: "02",
      title: "Private rooms with attached washrooms",
      description:
        "Each boat has proper bedrooms rather than berths, with a washroom off each one, a fan, and air conditioning depending on the category you choose.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow canal lined with coconut trees in Alappuzha",
      },
    },
    {
      id: "meals",
      number: "03",
      title: "Three meals, cooked on board",
      description:
        "Lunch, dinner and breakfast all come out of the galley behind you, Kerala style, with tea and snacks in between. Tell us about dietary needs when you book.",
      image: {
        src: "/images/kayaking/kayaking-10.jpg",
        alt: "Three kayaks travelling together through a shaded backwater canal",
      },
    },
    {
      id: "dawn",
      number: "04",
      title: "Dawn you do not have to travel for",
      description:
        "The best hour on the backwaters starts before six. On an overnight cruise you are already in the middle of it when it happens.",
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
      "Private houseboat charter, 12:00 PM to 9:00 AM",
      "Hotel or port pick-up and drop-off, on request",
      "Private rooms with attached washrooms",
      "Welcome drink on boarding",
      "Lunch, dinner and breakfast, cooked on board",
      "Tea and coffee",
      "Snacks",
      "Bottled water",
      "Fan, refrigerator and television on board",
      "Air conditioning, according to the category you choose",
      "An optional guide, at additional cost",
    ],
    excludedLabel: "Not included",
    excluded: [
      "Soft drinks and sodas.",
      "Alcoholic drinks. You are welcome to bring your own, or we can arrange them at additional cost if you tell us before the trip.",
    ],
  },
  meeting: {
    eyebrow: "Getting there",
    title: "Boarding &",
    accent: "Pick-up",
    addressLabel: "Boarding point",
    address: "Alappuzha, Kerala — jetty confirmed with your booking",
    pickupLabel: "Pick-up",
    pickup:
      "Hotel or port pick-up and drop-off is offered on request, at both ends of the cruise. Tell us where you are staying when you enquire.",
    infoLabel: "Good to know",
    info: houseboatInfo,
    cancellationLabel: "Cancellation",
    cancellation: houseboatCancellation,
  },
  notesIntro: {
    eyebrow: "Before you board",
    title: "Questions,",
    accent: "answered",
  },
  notes: [
    {
      id: "night-cruise",
      question: "Does the boat cruise through the night?",
      answer:
        "No, and that is deliberate as well as regulated — boats moor up before dark. You spend the night tied up on quiet open water, which is far better than it sounds: no engine, no movement, and the lake completely still.",
    },
    {
      id: "categories",
      question: "What is the difference between Deluxe, Premium and Luxury?",
      answer:
        "The category sets the finish of the rooms, the size of the open deck and the air-conditioning arrangement — in some categories the air conditioning runs only for part of the night. Tell us your group size and date when you enquire and we will send photographs and the exact arrangement for each option.",
    },
    {
      id: "ac",
      question: "Will the air conditioning run all night?",
      answer:
        "That depends on the boat and the category, because it runs off a generator. We will tell you the hours for your specific boat before you confirm, rather than after you board.",
    },
    {
      id: "food",
      question: "Can you cook for dietary requirements?",
      answer:
        "Yes, with notice at the time of booking. Vegetarian, Jain, no-onion-no-garlic and allergy requirements are all straightforward when the crew can plan the shopping around them.",
    },
    {
      id: "mosquitoes",
      question: "What about mosquitoes at night?",
      answer:
        "Rooms are screened and the boats carry repellent, and being moored in open water helps a great deal. Bring what you normally use if you are particularly sensitive.",
    },
    {
      id: "group-size",
      question: "How many of us can come?",
      answer:
        "The cruise is a private charter and the boat is matched to your group — one-bedroom boats through to larger multi-bedroom kettuvallams. Tell us how many of you there are and we will confirm the right boat.",
    },
  ],
  cta: {
    title: "One night.",
    accent: "The whole backwater day.",
    description:
      "Tell us your dates, how many of you are travelling and which boat category you have in mind. We will confirm availability and arrange both pick-ups.",
    primaryCta: { label: "Enquire About the Overnight Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See the Day Cruise", href: "/experiences/houseboat-day-cruise" },
  },
};

export default houseboatOvernight;

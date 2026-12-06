import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import { houseboatCancellation, houseboatInfo } from "./shared";

const houseboatDay: ExperienceDetail = {
  slug: "houseboat-day-cruise",
  experienceId: "houseboat-day",
  metaTitle: "Alleppey Houseboat Day Cruise",
  metaDescription:
    "A private kettuvallam houseboat day cruise across the Alappuzha backwaters from 11:00 AM to 5:00 PM, with welcome drink, Kerala lunch, tea and snacks across three boat tiers.",
  metaImage: {
    url: "/images/houseboat/houseboat-1.jpg",
    width: 1600,
    height: 1066,
    alt: "Private kettuvallam houseboat cruising the Alappuzha backwaters by day",
  },
  hero: {
    eyebrow: "Houseboat · Alappuzha Backwaters",
    headingLines: ["A Day Aboard a"],
    headingAccent: "Kettuvallam",
    tagline:
      "Six hours of canals, paddy fields and village waterfronts, from your own deck — with a Kerala lunch cooked on board as you drift.",
    image: {
      src: "/images/houseboat/houseboat-04.jpg",
      alt: "The quiet deck of a houseboat, with another boat passing on the lake beyond",
    },
    primaryCta: { label: "Enquire About the Day Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "check-in", icon: "checkIn", label: "Check in", values: ["11:00 AM"] },
    { id: "check-out", icon: "checkOut", label: "Check out", values: ["5:00 PM"] },
    { id: "meals", icon: "meals", label: "On board", values: ["Welcome drink · Lunch", "Tea & snacks"] },
    {
      id: "categories",
      icon: "stay",
      label: "Boat categories",
      values: ["Deluxe · Premium", "Luxury"],
    },
  ],
  overview: {
    eyebrow: "The cruise",
    title: "Six hours at the",
    accent: "pace of the water",
    lead:
      "A day cruise is the easiest way to see the breadth of the Alappuzha backwaters. You board at eleven, and for the next six hours the landscape comes to you: narrow shaded canals, open lake, paddy fields lying below the waterline, and village waterfronts going about an ordinary afternoon.",
    paragraphs: [
      "The boat is a kettuvallam — a rice barge rebuilt for guests, with an open front deck, shade, and a kitchen at the back. Lunch is Kerala food cooked on board while you cruise: rice, a fish or chicken curry, vegetables and pickle, served when you are ready for it rather than to a schedule.",
      "Every cruise is private. Only your group is aboard, which means the route can flex a little with the day — longer in the canals if the birdlife is good, longer on the open lake if the light is. Choose a Deluxe, Premium or Luxury boat when you enquire, and we will confirm what is available for your date.",
    ],
    pullQuote:
      "A houseboat is the one way to see the wide water and the narrow canals in a single afternoon, without ever having to get out of the shade.",
    image: {
      src: "/images/houseboat/houseboat-02.jpg",
      alt: "The shaded interior and deck of a traditional Kerala houseboat",
    },
    insetImage: {
      src: "/images/houseboat/houseboat-1.jpg",
      alt: "The open expanse of the Alappuzha backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "How the day runs",
    title: "From Eleven,",
    accent: "to five",
  },
  sessions: [
    {
      id: "day",
      label: "Day cruise",
      time: "11:00 AM – 5:00 PM",
      heading: "The shape of the afternoon",
      description:
        "Nothing on a day cruise needs managing. You board, the boat casts off, and the rest of it happens around you — lunch when you want it, tea when the afternoon starts to soften, and back at the jetty by five.",
      image: {
        src: "/images/shikara/shikara-02.jpg",
        alt: "Panoramic view of the Alappuzha backwaters",
      },
      moments: [
        {
          id: "board",
          marker: "11:00",
          title: "Welcome aboard",
          description:
            "Check in at the jetty, a welcome drink on the front deck, and the crew casts off into the main channel.",
        },
        {
          id: "canals",
          marker: "12:00",
          title: "Into the canals",
          description:
            "The boat turns off the open water into narrow, shaded channels where the paddy fields sit below the waterline.",
        },
        {
          id: "lunch",
          marker: "13:00",
          title: "Lunch on board",
          description:
            "A traditional Kerala meal, cooked in the galley behind you and served on the deck while the boat keeps moving.",
        },
        {
          id: "village",
          marker: "14:30",
          title: "Village waterfronts",
          description:
            "Past Kainakary and the smaller islands — toddy shops, fishing nets, children swimming off the steps.",
        },
        {
          id: "tea",
          marker: "15:30",
          title: "Tea and snacks",
          description:
            "Coffee or tea with something fried, as the heat lifts and the light starts to go gold.",
        },
        {
          id: "return",
          marker: "17:00",
          title: "Back at the jetty",
          description:
            "The boat comes alongside and your drop-off, if you asked for one, is waiting.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the cruise",
    title: "What the Day",
    accent: "Gives You",
  },
  highlights: [
    {
      id: "paddy",
      number: "01",
      title: "Paddy fields below the water",
      description:
        "Kuttanad farms below sea level, held back by low bunds you can almost touch from the deck. There is nowhere else in India where you cruise above the fields rather than beside them.",
      image: {
        src: "/images/kayaking/kayaking-10.jpg",
        alt: "Three kayaks travelling together through a shaded backwater canal",
      },
    },
    {
      id: "canals",
      number: "02",
      title: "Canals the big boats skip",
      description:
        "Our day route turns off the main channel into the narrow, shaded canals, where coconut palms close overhead and the water goes completely still.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow canal lined with coconut trees in Alappuzha",
      },
    },
    {
      id: "food",
      number: "03",
      title: "Kerala food, cooked on board",
      description:
        "Lunch comes out of the galley at the back of the boat: rice, curry, vegetables and pickle, with a fish or chicken option. Tell us about dietary needs when you book and the crew will plan around them.",
      image: {
        src: "/images/kayaking/kayaking-13.jpg",
        alt: "Everyday village life beside the Kerala backwaters",
      },
    },
    {
      id: "private",
      number: "04",
      title: "Your group, and nobody else",
      description:
        "Every cruise is a private charter. No shared decks, no fixed timetable beyond check-in and check-out, and a crew who will slow down wherever you want to stay longer.",
      image: {
        src: "/images/kayaking/kayaking-08.jpg",
        alt: "A quiet palm-lined canal in the Kerala backwaters",
      },
    },
  ],
  inclusions: {
    eyebrow: "The detail",
    title: "What's Included,",
    accent: "and what isn't",
    includedLabel: "Included",
    included: [
      "Private houseboat charter, 11:00 AM to 5:00 PM",
      "Hotel or port pick-up and drop-off, on request",
      "Welcome drink on boarding",
      "Traditional Kerala lunch, cooked on board",
      "Tea and coffee",
      "Snacks",
      "Bottled water",
      "Air conditioning",
      "Television and refrigerator on board",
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
      "Hotel or port pick-up and drop-off is offered on request. Tell us where you are staying when you enquire and we will arrange both ends of the day.",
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
      id: "categories",
      question: "What is the difference between Deluxe, Premium and Luxury?",
      answer:
        "The category sets the finish of the rooms, the size of the open deck and the air-conditioning arrangement. Rather than publish a specification that may not match the boat you get, tell us your group size and date when you enquire and we will send photographs of what is actually available in each category.",
    },
    {
      id: "group-size",
      question: "How many of us can come?",
      answer:
        "The cruise is a private charter, so the boat is matched to your group rather than the other way round. Tell us how many of you there are and we will confirm the right size of boat.",
    },
    {
      id: "food",
      question: "Can you cook for dietary requirements?",
      answer:
        "Yes, and please tell us at the time of booking rather than on the day. Vegetarian, Jain, no-onion-no-garlic and allergy requirements are all workable when the crew knows in advance.",
    },
    {
      id: "alcohol",
      question: "Can we bring alcohol on board?",
      answer:
        "You are welcome to bring your own. We can also arrange it at additional cost if you let us know before the trip. Soft drinks and sodas are not part of the package either way.",
    },
    {
      id: "children",
      question: "Does a day cruise suit children or older travellers?",
      answer:
        "It is the gentlest way to see the backwaters — shade, seating, a washroom and nothing to paddle. The boats are wheelchair and stroller accessible, and most travellers can take part.",
    },
    {
      id: "monsoon",
      question: "Is it worth cruising during the monsoon?",
      answer:
        "Many guests think it is the best season: the lake is full, the green is extraordinary and there are far fewer boats. The deck is covered, so rain watched from under a roof is part of the appeal.",
    },
  ],
  cta: {
    title: "Six hours on the water.",
    accent: "Lunch cooked as you go.",
    description:
      "Tell us your date, how many of you are travelling and which boat category you have in mind. We will confirm what is available and arrange your pick-up.",
    primaryCta: { label: "Enquire About the Day Cruise", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See the Overnight Cruise", href: "/experiences/houseboat-overnight" },
  },
};

export default houseboatDay;

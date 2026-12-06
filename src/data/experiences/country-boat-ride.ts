import type { ExperienceDetail } from "./types";
import { experienceEnquiryId, experienceIncludedId } from "./types";
import { dayTripCancellation, noAlcoholOnTheWater, waterTripInfo } from "./shared";

const countryBoatRide: ExperienceDetail = {
  slug: "country-boat-village-tour",
  experienceId: "country-boat-ride",
  metaTitle: "Country Boat Village Tour in Alappuzha",
  metaDescription:
    "A three-hour guided country boat tour from Alleppey through the island villages of Kainakary, Kuttamangalam and Venattukad — roughly 10 km of quiet canals.",
  metaImage: {
    url: "/images/country-boat/country-boat-02.jpg",
    width: 960,
    height: 1280,
    alt: "Traditional wooden country boat travelling through an Alappuzha village canal",
  },
  hero: {
    eyebrow: "Boat Rides · Kainakary Islands",
    headingLines: ["Guided Country Boat"],
    headingAccent: "Village Tour",
    tagline:
      "Three hours and about ten kilometres through island villages, under bridges no commercial boat can pass — the offbeat backwaters, with someone to explain them.",
    image: {
      src: "/images/kayaking/kayaking-10.jpg",
      alt: "Three kayaks travelling together through a shaded backwater canal",
    },
    primaryCta: { label: "Enquire About the Village Tour", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "See What's Included", href: `#${experienceIncludedId}` },
    scrollLabel: "Scroll to explore",
  },
  facts: [
    { id: "duration", icon: "duration", label: "Duration", values: ["3 hours"] },
    {
      id: "time",
      icon: "time",
      label: "Tour times",
      values: ["Sunrise · 6:00 – 9:00 AM", "Sunset · 4:00 – 7:00 PM"],
    },
    {
      id: "route",
      icon: "route",
      label: "Route",
      values: ["≈10 km, circular", "Kainakary · Kuttamangalam · Venattukad"],
    },
    {
      id: "price",
      icon: "price",
      label: "From",
      values: ["₹2,999 for two", "₹499 per extra person"],
    },
  ],
  overview: {
    eyebrow: "The tour",
    title: "The backwaters",
    accent: "behind the backwaters",
    lead:
      "This is the offbeat route. A traditional country boat takes you on a circular ten-kilometre journey through the island villages of Kainakary, Kuttamangalam and Venattukad, along canals that pass under low bridges — which is exactly why no commercial boat or tourist crowd ever gets there.",
    paragraphs: [
      "Three hours is enough to see a working landscape rather than a view of one. Paddy fields below the waterline, tea shops at the jetties, toddy being tapped from the palms, nets and lines set in ways that have not needed improving, sacred groves left standing between the fields, and village houses whose front doors open onto the water.",
      "A guide comes with the boat, and on this tour that is the difference between a pretty ride and an understanding of how Kuttanad actually works — why the fields sit below the sea, how the bunds hold, what the toddy tapper is doing up the palm. Depending on which window you book, the tour runs into sunrise or out through sunset.",
    ],
    pullQuote:
      "The canals here pass under bridges that large boats cannot clear. That one piece of geography is what keeps these villages quiet, authentic, and genuinely off the route.",
    image: {
      src: "/images/country-boat/country-boat-03.jpg",
      alt: "A canal lined by a stone causeway in the Alappuzha backwaters",
    },
    insetImage: {
      src: "/images/kayaking/kayaking-13.jpg",
      alt: "Everyday village life beside the Kerala backwaters",
    },
  },
  sessionsIntro: {
    eyebrow: "Two windows",
    title: "Sunrise, or",
    accent: "Sunset",
  },
  sessions: [
    {
      id: "sunrise",
      label: "Sunrise tour",
      time: "6:00 AM – 9:00 AM",
      heading: "The village getting up",
      description:
        "The morning tour catches the islands at work: boats going out, the first ferries, tea shops opening, and mist still sitting over the paddy. Birdlife is at its best in the first two hours of light.",
      image: {
        src: "/images/houseboat/houseboat-1.jpg",
        alt: "An aerial view of a houseboat cruising the open waters of Vembanad Lake",
      },
      moments: [
        {
          id: "push-off",
          marker: "06:00",
          title: "Into the mist",
          description:
            "Board the country boat and head straight into the island canals while the water is still grey.",
        },
        {
          id: "kainakary",
          marker: "06:45",
          title: "Kainakary",
          description:
            "The village along the waterline — ferry jetties, nets going out, the first tea shops lit.",
        },
        {
          id: "paddy",
          marker: "07:30",
          title: "Below the paddy bunds",
          description:
            "Through Kuttamangalam, where the fields sit lower than the canal and the pumps are already running.",
        },
        {
          id: "toddy",
          marker: "08:15",
          title: "Toddy and sacred groves",
          description:
            "Tapping at the top of the palms, and the small groves of old trees left standing between the fields.",
        },
        {
          id: "return",
          marker: "09:00",
          title: "Venattukad, and back",
          description: "The circle closes through Venattukad, with the heat only just arriving.",
        },
      ],
    },
    {
      id: "sunset",
      label: "Sunset tour",
      time: "4:00 PM – 7:00 PM",
      heading: "Into the last light",
      description:
        "The evening tour runs the same circle the other way round, finishing as the sky turns. It is the busier, more social half of the day on the islands — and the better one for photographs.",
      image: {
        src: "/images/kayaking/kayaking-05.jpg",
        alt: "The Alappuzha backwaters glowing copper at sunset",
      },
      moments: [
        {
          id: "set-out",
          marker: "16:00",
          title: "Out as the heat breaks",
          description:
            "Push off in the late afternoon, when the canals are flat and the islands come back outdoors.",
        },
        {
          id: "fishing",
          marker: "16:45",
          title: "Nets and lines",
          description:
            "Traditional fishing worked from small boats and from the bank, at the hour it actually happens.",
        },
        {
          id: "tea-shop",
          marker: "17:30",
          title: "A tea shop stop",
          description:
            "Pull in at a village shop — tea, a fried snack, and the day's conversation in full flow.",
        },
        {
          id: "golden",
          marker: "18:15",
          title: "Golden hour on the fields",
          description:
            "The paddy goes orange and the palms to silhouette as the boat works back through the canals.",
        },
        {
          id: "dusk",
          marker: "19:00",
          title: "Dusk at the jetty",
          description: "Back in just as the lamps come on along the waterline.",
        },
      ],
    },
  ],
  highlightsIntro: {
    eyebrow: "On the route",
    title: "What the Village Tour",
    accent: "Shows You",
  },
  highlights: [
    {
      id: "offbeat",
      number: "01",
      title: "Canals closed to big boats",
      description:
        "The route passes under low bridges and through channels that commercial and tourist boats physically cannot enter. That is the whole reason these villages are still quiet.",
      image: {
        src: "/images/country-boat/country-boat-02.jpg",
        alt: "A narrow canal lined with coconut trees in Alappuzha",
      },
    },
    {
      id: "working-life",
      number: "02",
      title: "A working landscape, explained",
      description:
        "Toddy tapping, traditional fishing techniques, the pumps and bunds that keep Kuttanad farmable, and the sacred groves between the fields — with a guide who can tell you how all of it fits together.",
      image: {
        src: "/images/kayaking/kayaking-08.jpg",
        alt: "A palm-lined canal in the Kerala backwaters",
      },
    },
    {
      id: "islands",
      number: "03",
      title: "Three villages, one circle",
      description:
        "Kainakary, Kuttamangalam and Venattukad, linked by about ten kilometres of canal in a circular route — so you cross different islands rather than doubling back on one channel.",
      image: {
        src: "/images/kayaking/kayaking-11.jpg",
        alt: "Quiet backwater islands near Alappuzha",
      },
    },
    {
      id: "birds",
      number: "04",
      title: "Birdwatching and tea shops",
      description:
        "Kingfishers, egrets, herons and cormorants along the whole route, and a stop at a village tea shop where almost no visitors ever appear.",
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
      "Three-hour tour in a traditional country boat",
      "A guide for the full route",
      "Safety gear and life jackets",
      "The circular Kainakary, Kuttamangalam and Venattukad route, roughly 10 km",
      "Village tea shop, paddy field, toddy tapping and fishing stops",
      "Sunrise or sunset timing, whichever you book",
      "Your own camera or drone is welcome on board",
      "A disposable rain cover through the monsoon, if it is needed",
    ],
    excludedLabel: "Not included",
    excluded: [
      "Pick-up and drop-off, which is offered at additional cost.",
      "Food and drink bought at the village tea shop or along the route.",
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
      "Pick-up is offered at additional cost. Tell us where you are staying when you enquire and we will quote it with the tour.",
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
      id: "pricing",
      question: "How does the pricing work?",
      answer:
        "The tour is ₹2,999 for two people, with each additional person at ₹499. Pick-up and drop-off is quoted separately. Please confirm the current rate with us when you enquire.",
    },
    {
      id: "country-boat",
      question: "What is a country boat?",
      answer:
        "A traditional wooden village boat — small, low, usually punted or rowed with a small motor for the longer stretches. It is the boat the islands actually use, which is why it fits through the canals that matter.",
    },
    {
      id: "sunrise-or-sunset",
      question: "Sunrise or sunset — which should we pick?",
      answer:
        "Sunrise for birdlife, mist and the village starting its day. Sunset for the light, the fishing and the social hour. If you only do one and you like photographs, take the sunset.",
    },
    {
      id: "walking",
      question: "Is there any walking involved?",
      answer:
        "Only short stops — a tea shop, a jetty, a look at the paddy bunds. The tour is not wheelchair accessible, but it asks very little of you physically.",
    },
    {
      id: "children",
      question: "Can children come along?",
      answer:
        "Yes. Infant seats are available, and three hours with plenty to look at tends to work better for children than a longer cruise. Let us know ages when you enquire.",
    },
    {
      id: "guide-language",
      question: "What languages does the guide speak?",
      answer:
        "English, Malayalam, Hindi and Tamil. Tell us which you would prefer when you book so we can match the guide to your group.",
    },
  ],
  cta: {
    title: "Ten kilometres of canal.",
    accent: "Three island villages.",
    description:
      "Tell us whether you want the sunrise or the sunset window, how many of you are coming, and where you are staying if you would like pick-up quoted.",
    primaryCta: { label: "Enquire About the Village Tour", href: `#${experienceEnquiryId}` },
    secondaryCta: { label: "Browse All Experiences", href: "/#experiences" },
  },
};

export default countryBoatRide;

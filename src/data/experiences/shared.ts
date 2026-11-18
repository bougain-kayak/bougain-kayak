/**
 * Clauses that are genuinely the same across several offerings.
 *
 * Kept in one place so the booking terms can't drift between pages: the
 * paddling and boat-ride trips share one cancellation window, and the two
 * houseboat cruises share the longer package policy.
 */

/** Short trips on the water: kayaking, shikara, country boat. */
export const dayTripCancellation = [
  "Cancel up to 24 hours before your start time for a full refund.",
];

/** Overnight and full-day houseboat packages, which are held per boat. */
export const houseboatCancellation = [
  "Cancel more than 30 days before check-in and 90% of the amount is retained.",
  "Cancel 15 to 30 days before check-in for a 50% refund.",
  "Cancel inside 7 days of check-in and no refund is due.",
  "Refunds are processed within 45 days, in the order the requests arrive.",
  "Changes on the day, or a guest who cannot check in, do not reduce the rate.",
  "Guests added after the booking is confirmed are charged separately.",
];

/** Practical notes common to the trips that launch from a jetty. */
export const waterTripInfo = [
  "Confirmation is sent at the time of booking",
  "Not wheelchair accessible",
  "Close to public transport",
  "Infant seats available",
  "Suitable for most travellers",
];

/** Practical notes common to both houseboat cruises. */
export const houseboatInfo = [
  "Confirmation is sent at the time of booking",
  "Wheelchair accessible",
  "Stroller accessible",
  "Tell us about any dietary requirements when you book",
  "Close to public transport",
  "Suitable for most travellers",
  "Private charter — only your group is aboard",
  "The full confirmed amount is payable; card payments cannot be taken on board",
];

/** Exclusions shared by the trips where guests buy their own food ashore. */
export const buyYourOwnMeals =
  "Meals. Kerala-style breakfast or lunch can be bought along the route, at your own expense.";

export const noAlcoholOnTheWater =
  "Alcohol, which is not permitted on the water. Safety comes first — everyone comes back.";

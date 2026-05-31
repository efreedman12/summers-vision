/**
 * Central site configuration.
 *
 * EDIT THIS FILE to update practice details site-wide. Anything marked
 * `TODO`/`[PLACEHOLDER]` is awaiting real info and should be filled in before launch.
 */

export const site = {
  // TODO: Confirm the official practice name. "Summers Vision" is a placeholder.
  practiceName: "Summers Vision",
  tagline: "Specialty & Scleral Contact Lens Care",

  // Practitioner — verified from public credentials. Safe to display.
  doctor: {
    name: "Beth Summers, O.D., M.S.",
    shortName: "Dr. Summers",
    title: "Doctor of Optometry",
    credentials: [
      "Doctor of Optometry (O.D.), SUNY College of Optometry",
      "M.S. in Vision Science, SUNY College of Optometry",
      "Fellow, American Academy of Optometry (FAAO)",
      "Fellow, Scleral Lens Education Society (FSLS)",
      "Member, American Optometric Association",
    ],
  },

  // Location — city/state confirmed; street address pending.
  address: {
    line1: "[PLACEHOLDER — street address]", // TODO
    city: "Plano",
    state: "TX",
    zip: "[PLACEHOLDER — ZIP]", // TODO
  },

  // Contact — pending. Update when phone/email are live.
  phone: "[PLACEHOLDER — phone]", // TODO  e.g. "(972) 555-0100"
  phoneHref: "tel:+10000000000", // TODO  match the number above
  email: "[PLACEHOLDER — email]", // TODO  e.g. "hello@summersvision.com"

  // Hours — pending. Each line renders as a row.
  hours: [
    { day: "Monday – Thursday", time: "[PLACEHOLDER]" }, // TODO
    { day: "Friday", time: "[PLACEHOLDER]" }, // TODO
    { day: "Saturday – Sunday", time: "Closed" },
  ],

  // Booking — wired up once the EHR / practice-management system is chosen.
  // Set `bookingUrl` to the scheduler link (or embed) when available; until then
  // the UI shows a "call us" fallback.
  bookingUrl: "" as string, // TODO: e.g. EHR patient-portal or NexHealth/Calendly URL

  // Optional Google Maps embed src. Leave empty to hide the map.
  mapEmbedSrc: "" as string, // TODO: paste Google Maps "embed" iframe src

  // Contact form: paste a form-handling endpoint (e.g. a Formspree URL) to make
  // the contact form live. While empty, the page shows a "call or email" prompt.
  // NOTE: keep this for GENERAL inquiries only — do NOT collect medical/health
  // info here. Patient intake (PHI) must go through a HIPAA-compliant, BAA-backed
  // system once the EHR is in place.
  contactFormEndpoint: "" as string, // TODO
} as const;

export type Site = typeof site;

// Central place for all business details.
// TODO: replace the remaining values marked PLACEHOLDER with the real details.

export const site = {
  name: "Thandanani Funerals",
  tagline: "Honouring every life with love and dignity",
  instagram: "https://www.instagram.com/thandanani_funerals/",
  instagramHandle: "@thandanani_funerals",

  // Main number, used on the "Call" buttons
  phone: "066 555 7134",
  phoneHref: "tel:+27665557134",
  phones: [
    { label: "Cell", number: "066 555 7134", href: "tel:+27665557134" },
    { label: "Office", number: "010 023 1321", href: "tel:+27100231321" },
  ],
  whatsapp: "https://wa.me/message/J5NTCY6EVE7VL1",
  email: "thandanani.funerals@gmail.com",
  // Opens a new Gmail message addressed to the business
  gmailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=thandanani.funerals@gmail.com",

  address: "Shop No. 3, Zone 6, Irvin’s Complex, Chris Hani Rd, Soweto, Johannesburg, Gauteng",
  // Exact shop location (from the Google Maps pin the owner shared)
  mapsQuery: "-26.259583,27.945299",
  get mapsUrl() {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(this.mapsQuery);
  },
  get mapsEmbedUrl() {
    return "https://www.google.com/maps?output=embed&z=16&q=" + encodeURIComponent(this.mapsQuery);
  },

  // PLACEHOLDER hours
  hours: [
    { days: "Monday – Friday", time: "08:00 – 17:00" },
    { days: "Saturday", time: "08:00 – 13:00" },
    { days: "Sunday & public holidays", time: "On call" },
  ],
  available247: true,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

// PLACEHOLDER services — confirm which of these Thandanani offers.
export const services = [
  {
    title: "Funeral arrangements",
    summary:
      "We plan and coordinate the full funeral with your family, from the first call to the final farewell.",
    points: ["Home visit to discuss wishes", "Venue and programme planning", "Liaison with church and family"],
  },
  {
    title: "Funeral cover & plans",
    summary:
      "Affordable funeral plans that give your family peace of mind when it is needed most.",
    points: ["Single and family plans", "Extended family options", "Simple monthly premiums"],
  },
  {
    title: "Collection & mortuary care",
    summary:
      "Respectful collection of your loved one, day or night, with professional mortuary care.",
    points: ["24-hour collection", "Cold-room storage", "Dressing and preparation"],
  },
  {
    title: "Hearse & family transport",
    summary:
      "Well-kept hearses and family cars so that everyone arrives together and on time.",
    points: ["Hearse service", "Family car hire", "Long-distance transport"],
  },
  {
    title: "Tents, chairs & décor",
    summary:
      "Everything needed for the home and graveside, set up and taken down by our team.",
    points: ["Tents and chairs", "Tables and décor", "Lowering device and grave dressing"],
  },
  {
    title: "Repatriation",
    summary:
      "We bring your loved one home, handling the paperwork and transport across provinces and borders.",
    points: ["Cross-province transport", "Cross-border repatriation", "Documentation support"],
  },
  {
    title: "Coffins & caskets",
    summary:
      "A range of coffins and caskets to suit every wish and budget.",
    points: ["Wide range of styles", "Options for every budget", "Viewing on request"],
  },
  {
    title: "Tombstones",
    summary:
      "Lasting memorials crafted with care, so that their memory stands for generations.",
    points: ["Custom designs", "Engraving", "Installation"],
  },
];

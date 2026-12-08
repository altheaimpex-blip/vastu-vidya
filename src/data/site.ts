export const SITE_CONFIG = {
  brandName: "Vastu Vidya",
  shortBrand: "VASTU VIDYA",
  tagline: "Architectural Vastu Shastra & Spatial Harmony",
  founder: {
    name: "Architect Rahul Khode",
    shortName: "Ar. Rahul Khode",
    title: "Founder & Principal Vastu Architect",
    graduatedYear: 2004,
    experienceYears: "22+",
    photoPath: "/images/rahul-khode.jpg",
  },
  contact: {
    address: "1st Floor, 96, Abhyankar Nagar, Nagpur-440010.",
    city: "Nagpur",
    state: "Maharashtra",
    postalCode: "440010",
    country: "India",
    whatsappNumber: "919665041000",
    whatsappDisplay: "+91-96650 41000",
    whatsappHref: "https://wa.me/919665041000",
    phoneHref: "tel:+919665041000",
    email: "earthfoundation.ctfa@gmail.com",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Abhyankar+Nagar,+Nagpur,+Maharashtra+440010&output=embed",
  },
  copyrightYear: 2026,
  siteUrl: "https://vastuvidya.maxsolz.in",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const SERVICE_NAV_LINKS = [
  {
    slug: "holistic-vastu-counselling",
    title: "Holistic Vastu Counselling",
    code: "01",
    href: "/holistic-vastu-counselling",
    desc: "Rooted in the five fundamental pillars of Vastu Vidya",
  },
  {
    slug: "strategic-land-selection",
    title: "Strategic Land Selection",
    code: "02",
    href: "/strategic-land-selection",
    desc: "Pre-purchase plot & site suitability analysis",
  },
  {
    slug: "architectural-planning-master-designing",
    title: "Architectural Planning & Master Designing",
    code: "03",
    href: "/architectural-planning-master-designing",
    desc: "Integrated Vastu design from the very first line",
  },
  {
    slug: "vastu-corrections-remedial-solutions",
    title: "Vastu Corrections & Remedial Solutions",
    code: "04",
    href: "/vastu-corrections-remedial-solutions",
    desc: "Non-invasive remedies without demolition",
  },
  {
    slug: "professional-collaborations",
    title: "Professional Collaborations",
    code: "05",
    href: "/professional-collaborations",
    desc: "Joint Vastu advisory for architects & builders",
  },
  {
    slug: "academics-research",
    title: "Academics & Research",
    code: "06",
    href: "/academics-research",
    desc: "Workshops, documentation & Vastu research",
  },
] as const;

export const MAIN_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

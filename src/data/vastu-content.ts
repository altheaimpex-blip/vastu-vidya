export interface ElementItem {
  name: string;
  sanskrit: string;
  shortDesc: string;
  serviceDesc: string;
  iconPath: string;
}

export interface PillarItem {
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  tag: string;
}

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  navTitle: string;
  cardSummary: string;
  heroSubheadline: string;
  imagePath: string;
  introHeading: string;
  introParagraphs: string[];
  approachHeading: string;
  approachParagraphs: string[];
  listHeading: string;
  listItems: { label?: string; text: string }[];
  secondaryListHeading?: string;
  secondaryListSubheading?: string;
  secondaryListItems?: string[];
  showFiveElements?: boolean;
}

export interface TestimonialItem {
  name: string;
  quote: string;
  rating: number;
  projectType: string;
}

export const STATS = [
  {
    value: "22+ Yrs",
    label: "Architectural Vastu Practice",
    detail: "B.Arch (2004) · Nagpur & Pan-India",
  },
  {
    value: "5 Pillars",
    label: "Classical Stapatya Veda",
    detail: "Panch Maha Tatva to Tantra Sutra",
  },
  {
    value: "45 Fields",
    label: "Vastu Purush Mandala",
    detail: "Sacred spatial & directional matrix",
  },
  {
    value: "6 Sectors",
    label: "Space Typologies Served",
    detail: "Residential, Commercial, Industrial & Sacred",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Experienced Team",
    badge: "Since 2004",
    description:
      "Benefit from expert Vastu guidance backed by years of architectural knowledge and practical experience.",
  },
  {
    title: "Tailored Suggestions",
    badge: "Custom Scope",
    description:
      "Receive customized solutions designed specifically for your property’s layout and unique requirements.",
  },
  {
    title: "Practical Remedies",
    badge: "Non-Invasive",
    description:
      "Implement simple, effective Vastu solutions without unnecessary structural changes or major renovations.",
  },
  {
    title: "Trusted Client Support",
    badge: "Transparent",
    description:
      "Enjoy transparent consultations, reliable advice, and dedicated assistance throughout your Vastu journey.",
  },
] as const;

export const PHILOSOPHY_INTRO = {
  eyebrow: "Stapatya Veda · Sacred Spatial Science",
  heading: "Beyond Physical Dimensions of Architecture",
  quoteSanskrit: "Yat Pinde Tat Brahmande",
  quoteTranslation: "As is the microcosm, so is the macrocosm.",
  closingQuote:
    "When this science is blessed with divine will, wisdom, consciousness, and grace, it becomes Vastu Vidya.",
  paragraphs: [
    "The universe does not exist in isolation, nor do the structures we build to shelter our lives. Every brick laid, every pillar raised, and every boundary defined is a silent dialogue between human consciousness and cosmic intelligence.",
    "For centuries, humanity has sought a state of equilibrium—a way to bridge the material desires of the earthly plane with the spiritual aspirations of the soul. This text is born from that very pursuit. It is an invitation to look beyond the physical dimensions of Architecture and rediscover Vastu Vidya: the living, breathing wisdom that transforms mere spaces into sacred ecosystems of peace, prosperity, and ascension.",
    "The ultimate goal of humanity is to grow and achieve both spiritual and material perfection. This continuous effort has birthed countless sciences and technologies on Earth, including Stapatya Veda (the science of architecture and establishment).",
    "Vastu Shastra is the pure essence of this science, shaping the spaces where humans live. Its sole purpose is to align human life with the laws of nature. It is a precise science that combines the energy channels of the five great elements, Mother Earth, cosmic connection, geometries, and spirituality into practical formulas for building.",
  ],
  benediction:
    "May this knowledge illuminate your path, harmonize your Vastu, and elevate your spirit.",
};

export const FIVE_ELEMENTS: ElementItem[] = [
  {
    name: "Earth",
    sanskrit: "Prithvi",
    shortDesc: "Brings stability.",
    serviceDesc: "Stability, grounding, and the strength of structure.",
    iconPath: "/images/elements/earth.png",
  },
  {
    name: "Water",
    sanskrit: "Jal",
    shortDesc: "Brings flow and liquidity.",
    serviceDesc: "Flow, clarity, and the circulation of prosperity.",
    iconPath: "/images/elements/water.png",
  },
  {
    name: "Fire",
    sanskrit: "Agni",
    shortDesc: "Brings transformation.",
    serviceDesc: "Energy, warmth, and vitality within the space.",
    iconPath: "/images/elements/fire.png",
  },
  {
    name: "Air",
    sanskrit: "Vayu",
    shortDesc: "Brings movement, expansion, and contraction.",
    serviceDesc: "Ventilation, movement, and freshness through the home.",
    iconPath: "/images/elements/air.png",
  },
  {
    name: "Space",
    sanskrit: "Akasha",
    shortDesc: "Provides the medium and openness.",
    serviceDesc: "Openness, light, and the central energy of the layout.",
    iconPath: "/images/elements/space.png",
  },
];

export const FIVE_PILLARS: PillarItem[] = [
  {
    number: "01",
    title: "Panch Maha Tatva",
    subtitle: "The Five Great Elements",
    description: "The foundation of all matter and energy balance.",
    tag: "Earth · Water · Fire · Air · Space",
  },
  {
    number: "02",
    title: "Vastu Purush Mandala",
    subtitle: "Sacred Spatial Matrix",
    description:
      "A highly purposeful energy grid used to fulfil human goals. It maps 45 distinct deities (energy fields) within a space.",
    tag: "45 Energy Fields",
  },
  {
    number: "03",
    title: "Kaal Sutra",
    subtitle: "Cosmic Rhythm & Timing",
    description:
      "Doing the right thing at the right time by following the cycles and rhythms of the universe. This pillar relies on the wisdom of Jyotish Shastra (astrology).",
    tag: "Jyotish Shastra",
  },
  {
    number: "04",
    title: "Yog Sutra",
    subtitle: "Subtle Energy Channels",
    description:
      "The practice of connecting the inner self to the Supreme Consciousness using the physical body and its energy channels.",
    tag: "Inner Self & Consciousness",
  },
  {
    number: "05",
    title: "Tantra Sutra",
    subtitle: "Manifestation Science",
    description:
      "The correct use of spiritual formulas and actions to manifest one’s goals.",
    tag: "Manifesting Goals",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "holistic-vastu-counselling",
    code: "01",
    title: "Holistic Vastu Counselling",
    navTitle: "Holistic Vastu Counselling",
    cardSummary:
      "Consultation rooted firmly in the five fundamental pillars of Vastu Vidya to align spaces with natural energies.",
    heroSubheadline: "Bringing your space into harmony with natural energies.",
    imagePath: "/images/services/holistic.webp",
    introHeading: "A complete perspective on space and energy",
    introParagraphs: [
      "Every space has its own character, purpose, and energy. Holistic Vastu Counselling offers a thoughtful approach to understanding the relationship between your surroundings and the natural principles of Vastu Vidya.",
      "Rooted in the five fundamental pillars of Vastu Vidya, our consultation looks at a space as a whole rather than focusing on isolated elements. It considers how the layout, orientation, and overall arrangement of a space can be aligned with natural energies to create an environment that feels balanced, harmonious, and purposeful.",
    ],
    approachHeading: "A holistic approach to your space",
    approachParagraphs: [
      "Our approach goes beyond conventional observations. By applying the core principles of Vastu Vidya, we aim to understand the unique requirements of each space and offer guidance that is practical, considered, and relevant to its intended use.",
      "Whether you are planning a new space or seeking guidance for an existing property, the consultation provides a structured perspective on creating a better relationship between your built environment and its natural surroundings.",
    ],
    listHeading: "What the consultation offers",
    listItems: [
      {
        label: "Principle-based assessment",
        text: "Guidance rooted in the five fundamental pillars of Vastu Vidya.",
      },
      {
        label: "Holistic understanding",
        text: "A broader assessment of the space, its purpose, and its spatial arrangement.",
      },
      {
        label: "Personalised guidance",
        text: "Recommendations aligned with the specific characteristics and requirements of your property.",
      },
      {
        label: "Practical direction",
        text: "Thoughtful insights to help you make informed decisions about your space.",
      },
    ],
    showFiveElements: true,
  },
  {
    slug: "strategic-land-selection",
    code: "02",
    title: "Strategic Land Selection",
    navTitle: "Strategic Land Selection",
    cardSummary:
      "Pre-purchase site analysis and evaluation to ensure optimal energetic and structural potential.",
    heroSubheadline: "Choose the right land before you commit.",
    imagePath: "/images/services/land.webp",
    introHeading: "Evaluating land potential from the ground up",
    introParagraphs: [
      "The potential of any built environment begins with the land it stands upon. Strategic Land Selection focuses on evaluating a site through the principles of Vastu Vidya, helping identify land that offers favourable natural, spatial, and structural characteristics before a purchase or development decision is made.",
      "Our approach combines traditional Vastu principles with a thoughtful assessment of the site’s orientation, shape, surroundings, topography, and other essential characteristics. The objective is to understand the inherent potential of the land and its suitability for the intended purpose.",
    ],
    approachHeading: "A considered approach to land evaluation",
    approachParagraphs: [
      "Every plot has its own geographical features and environmental context. Through a systematic evaluation, we study how these factors relate to the fundamental principles of Vastu Vidya and the future possibilities of the site.",
      "Whether you are considering land for a residence, commercial development, or an institutional project, our guidance helps you make a more informed decision before taking the next step.",
    ],
    listHeading: "What the evaluation covers",
    listItems: [
      {
        label: "Site Orientation & Direction",
        text: "Assessment of the site’s directional alignment and orientation in relation to Vastu principles.",
      },
      {
        label: "Plot Shape & Configuration",
        text: "Evaluation of the land’s geometry, proportions, dimensions, and overall layout.",
      },
      {
        label: "Natural Features & Topography",
        text: "Study of the land’s levels, slope, terrain, and surrounding natural elements.",
      },
      {
        label: "Surrounding Environment",
        text: "Assessment of neighbouring structures, access roads, adjoining properties, and environmental influences.",
      },
      {
        label: "Vastu Suitability",
        text: "Evaluation of the site’s overall compatibility with its intended use through established Vastu Vidya principles.",
      },
    ],
    secondaryListHeading: "Who It’s For",
    secondaryListSubheading: "Ideal before any purchase",
    secondaryListItems: [
      "Individuals buying a plot to build their dream home",
      "Builders and developers evaluating land for projects",
      "Businesses and institutions selecting a site for new facilities",
    ],
  },
  {
    slug: "architectural-planning-master-designing",
    code: "03",
    title: "Architectural Planning & Master Designing",
    navTitle: "Architectural Planning & Designing",
    cardSummary:
      "Comprehensive design for new constructions across residential, commercial, industrial, institutional, civic, and spiritual sectors (including temples and meditation centers).",
    heroSubheadline: "Designed with Vastu from the very first line.",
    imagePath: "/images/services/planning.webp",
    introHeading: "Where traditional Vastu principles meet thoughtful architecture",
    introParagraphs: [
      "Every successful built environment begins with a well-conceived design. Architectural Planning & Designing brings together the principles of Vastu Vidya and contemporary architectural thinking to create spaces that are functional, harmonious, and aligned with their intended purpose.",
      "Our approach integrates Vastu principles from the earliest stages of planning, ensuring that site orientation, spatial organisation, zoning, circulation, and architectural design are considered as part of a cohesive vision. Rather than treating Vastu as an afterthought, we incorporate it into the overall design process to establish a meaningful relationship between built spaces and their natural surroundings.",
    ],
    approachHeading: "Designing with purpose and precision",
    approachParagraphs: [
      "Every project has its own functional requirements, context, and design objectives. Our planning approach considers the unique character of each development while applying the foundational principles of Vastu Vidya.",
      "From initial concepts and spatial planning to comprehensive master layouts, we aim to create designs that balance functionality, architectural expression, and traditional knowledge. Our expertise extends across diverse sectors, including residential, commercial, industrial, institutional, civic, and spiritual developments such as temples and meditation centres.",
    ],
    listHeading: "What the service encompasses",
    listItems: [
      {
        label: "Conceptual Planning",
        text: "Establishing the overall design vision in accordance with project requirements and Vastu principles.",
      },
      {
        label: "Site Planning & Master Layouts",
        text: "Developing comprehensive spatial arrangements that consider site characteristics, orientation, and functional zoning.",
      },
      {
        label: "Architectural Design Integration",
        text: "Incorporating Vastu principles into architectural concepts, layouts, and design development.",
      },
      {
        label: "Spatial Organisation",
        text: "Planning room locations, movement patterns, circulation, and functional relationships between spaces.",
      },
      {
        label: "Sector-Specific Design",
        text: "Addressing the distinct planning needs of residential, commercial, industrial, institutional, civic, and spiritual projects.",
      },
      {
        label: "Specialised Spiritual Spaces",
        text: "Thoughtful planning for temples, meditation centres, and other spaces dedicated to spiritual and contemplative activities.",
      },
    ],
  },
  {
    slug: "vastu-corrections-remedial-solutions",
    code: "04",
    title: "Vastu Corrections & Remedial Solutions",
    navTitle: "Vastu Corrections & Remedial Solutions",
    cardSummary:
      "Diagnostic evaluation and non-invasive remedies for existing buildings to balance and rectify spatial flaws.",
    heroSubheadline: "Restore balance without rebuilding.",
    imagePath: "/images/services/corrections.webp",
    introHeading: "Transforming existing spaces through thoughtful interventions",
    introParagraphs: [
      "Not every space is designed in accordance with Vastu principles, and structural modifications are not always practical or necessary. Vastu Corrections & Remedial Solutions focuses on identifying spatial imbalances and suggesting appropriate remedial measures to improve the overall alignment of existing buildings with the principles of Vastu Vidya.",
      "Through a detailed diagnostic evaluation, we study the layout, orientation, spatial arrangement, and functional characteristics of a property to identify areas that may require attention. Based on these observations, we recommend carefully considered, non-invasive solutions that work within the limitations of the existing structure.",
    ],
    approachHeading: "Correcting with understanding, not reconstruction",
    approachParagraphs: [
      "Every building has its own design, purpose, and constraints. Our approach prioritises practical interventions that respect the existing architecture while addressing identified Vastu considerations.",
      "Rather than recommending extensive structural alterations, we explore suitable corrective measures that can be implemented with minimal disruption to the space and its occupants. Each recommendation is guided by traditional Vastu principles and tailored to the specific requirements of the property.",
    ],
    listHeading: "How remedial evaluation works",
    listItems: [
      {
        label: "Diagnostic Spatial Audit",
        text: "Detailed evaluation of orientation, room functions, entrances, and elemental balance.",
      },
      {
        label: "Non-Invasive Remedies",
        text: "Practical, targeted adjustments designed to work within existing structural boundaries.",
      },
      {
        label: "Customized Implementation",
        text: "Clear, prioritized steps tailored to occupants, usage patterns, and property constraints.",
      },
    ],
    secondaryListHeading: "Who It’s For",
    secondaryListSubheading: "For spaces that already exist",
    secondaryListItems: [
      "Homeowners and tenants living in an existing house or apartment",
      "Business owners looking to improve an office, shop, or factory",
      "Anyone who wants better balance without major reconstruction",
    ],
  },
  {
    slug: "professional-collaborations",
    code: "05",
    title: "Professional Collaborations",
    navTitle: "Professional Collaborations",
    cardSummary:
      "Joint venture expertise offering specialized Vastu and design integration for architects, urban planners, interior designers, and builders.",
    heroSubheadline: "Vastu expertise that fits into your workflow.",
    imagePath: "/images/services/collaborations.webp",
    introHeading: "Bringing together architectural expertise and Vastu Vidya",
    introParagraphs: [
      "Creating meaningful spaces requires collaboration between diverse disciplines. Professional Collaborations offers an opportunity to integrate traditional Vastu knowledge with contemporary architectural and design practices, bringing a holistic perspective to the planning and development of built environments.",
      "We work alongside architects, urban planners, interior designers, builders, and other industry professionals to incorporate Vastu principles into their projects from the conceptual stage through design development. By combining specialised Vastu expertise with professional design capabilities, we aim to create spaces that are functionally efficient, aesthetically considered, and aligned with natural principles.",
    ],
    approachHeading: "A collaborative approach to integrated design",
    approachParagraphs: [
      "Every project presents its own creative vision, technical requirements, and development challenges. Our collaborative approach respects the expertise of each professional while offering specialised Vastu insights that complement the overall design process.",
      "Whether it involves individual residential projects, large-scale developments, interior spaces, or urban planning initiatives, we provide project-specific guidance to help bridge the relationship between traditional Vastu Vidya and contemporary design.",
    ],
    listHeading: "What we offer",
    listItems: [
      { text: "Vastu review at concept, planning, and detailing stages" },
      { text: "Joint development of layouts and master plans" },
      { text: "Clear, practical inputs your team can apply directly" },
      { text: "Client-facing support to explain Vastu decisions" },
      {
        text: "Flexible engagement, from one project to a long-term partnership",
      },
    ],
  },
  {
    slug: "academics-research",
    code: "06",
    title: "Academics & Research",
    navTitle: "Academics & Research",
    cardSummary:
      "Advancing the field of architectural Vastu through dedicated research initiatives, workshops, and educational programs.",
    heroSubheadline: "Keeping an ancient science alive and evolving.",
    imagePath: "/images/services/academics.webp",
    introHeading: "Exploring and advancing architectural Vastu knowledge",
    introParagraphs: [
      "Vastu Vidya is a traditional body of knowledge with significant relevance to the way we understand and design built environments. Academics & Research is dedicated to exploring its foundational principles, encouraging deeper understanding, and advancing the application of architectural Vastu through systematic research, education, and knowledge-sharing initiatives.",
      "Our approach seeks to bridge traditional wisdom with contemporary architectural thinking through academic exploration, research initiatives, workshops, and educational programmes. By encouraging critical inquiry and the exchange of ideas, we aim to contribute to a deeper and more informed understanding of Vastu Vidya and its relevance in modern architecture and planning.",
    ],
    approachHeading: "Preserving knowledge while encouraging discovery",
    approachParagraphs: [
      "The study of architectural Vastu extends beyond its practical application. It involves understanding traditional concepts, examining their architectural implications, and exploring their relationship with contemporary design practices.",
      "Through dedicated academic and research activities, we encourage students, researchers, architects, and professionals to engage with Vastu Vidya as a subject of continued learning and exploration. Inspiring knowledge through research and learning remains central to our mission.",
    ],
    listHeading: "Our focus",
    listItems: [
      {
        text: "Study of classical Vastu principles and their application today",
      },
      {
        text: "Research into how built spaces and natural energies relate",
      },
      {
        text: "Practical, hands-on learning for students and professionals",
      },
      { text: "Collaboration with institutions and fellow researchers" },
      { text: "Making Vastu knowledge accessible and well documented" },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Priya Sharma",
    projectType: "Residential Consultation",
    rating: 4.5,
    quote:
      "Rahul sir explained every Vastu aspect with great clarity. The recommendations were practical, easy to follow, and brought a noticeable sense of peace to our new home.",
  },
  {
    name: "Amit Deshmukh",
    projectType: "Commercial Office",
    rating: 5,
    quote:
      "We consulted Vastu Vidya before setting up our office, and the experience was excellent. The guidance was professional, detailed, and perfectly suited to our workspace.",
  },
  {
    name: "Neha Kulkarni",
    projectType: "Architectural Vastu",
    rating: 5,
    quote:
      "The consultation was thorough and based on both Vastu principles and architectural understanding. We appreciated the personalized approach and genuine advice throughout.",
  },
  {
    name: "Rohit Agrawal",
    projectType: "Remedial Solutions",
    rating: 4.5,
    quote:
      "I was impressed by the practical remedies suggested without major structural changes. The process was transparent, and every recommendation was explained patiently.",
  },
];

export const ABOUT_CONTENT = {
  openingPoem: [
    "For two-and-twenty winters, my hands have traced the lines,",
    "Where the rhythm of creation and the spark of science twines.",
    "I have measured out the geometry, the math of stone and space,",
    "Balancing the art of creation with nature’s breathing grace.",
  ],
  leadQuote:
    "“Architecture is more than form—it is a continuous journey of the soul. For twenty-two years, I have blended modern Architecture with ancient wisdom, transforming divine ideology into sacred, sustainable spaces.”",
  narrativePoem: [
    "Graduating in 2004 from Architecture, where the blueprint first unfurled, I stepped into the chaos of a multi-sided world.",
    "Where Creativity & Innovation ignite the initial spark, Science & Technology leave their enduring mark. Through Mathematics & Geometry, the unseen boundaries rise, while Art & Economics balance value in our eyes.",
    "Deep within Nature & Biodiversity, the living blueprints grow, as Emotions & Intelligence direct the human flow. We stand between History & the Future, where changing eras meet, to build Prosperity & Abundance right beneath our feet.",
    "Through the currents of Politics & Power, structures learn to stand, guided by Government & Policies across the changing land. Bound together by the Humanitarian Values that we hold, the story of Society is elegantly told.",
    "Learning is a river that never meets an end, but when my soul inclined to see what human hands could mend, the dimensions shifted softly, the earthly curtains fell—and ancient secrets whispered where the cosmic energies dwell.",
  ],
  synthesisQuote:
    "“Vastu Vidya is the ultimate synthesis of this twenty-two-year evolution—a living bridge engineered to connect ancient consciousness with modern architecture.”",
  signatureLine:
    "I am Ar. Rahul Khode—a seeker of the light, who turns the grand ideology into tangible, sacred sight.",
  milestonesAccordion: [
    {
      period: "2004 — Foundation",
      title: "Architectural Graduation & Practice Inception",
      rows: [
        {
          aspect: "Academic Foundation",
          detail:
            "Graduated in Architecture (2004), grounding spatial practice in geometry, structure, and human-centric design.",
        },
        {
          aspect: "Design Inquiry",
          detail:
            "Began bridging analytical architectural engineering with classical Indian spatial sciences (Stapatya Veda).",
        },
      ],
    },
    {
      period: "2005 – 2018 — Multidisciplinary Evolution",
      title: "Residential, Commercial, Industrial & Spiritual Integration",
      rows: [
        {
          aspect: "Comprehensive Planning",
          detail:
            "Applied Vastu Purush Mandala zoning from the first architectural line across residences, workplaces, and institutions.",
        },
        {
          aspect: "Non-Invasive Remedies",
          detail:
            "Developed diagnostic methodologies for rectifying spatial imbalances in built structures without demolition.",
        },
      ],
    },
    {
      period: "2019 – 2026 — Vastu Vidya & Research",
      title: "22+ Years of Practice, Collaborations & Academics",
      rows: [
        {
          aspect: "Holistic Practice",
          detail:
            "Established Vastu Vidya in Abhyankar Nagar, Nagpur, unifying the Five Pillars across consultations and master design.",
        },
        {
          aspect: "Research & Mentorship",
          detail:
            "Dedicated educational initiatives, workshops, and professional collaborations with architects, builders, and planners.",
        },
      ],
    },
  ],
};

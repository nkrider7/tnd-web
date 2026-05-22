export const party = {
  name: "Trinetra Niti Dal",
  shortName: "TND",
  tagline: "Vision with conscience. Governance with clarity.",
  motto: "Dharma in policy. Nyaya in practice. Seva in spirit.",
  description:
    "Trinetra Niti Dal is a civic movement rooted in the wisdom of foresight — the third eye that sees beyond rhetoric. We seek a republic where institutions serve the people, culture strengthens unity, and progress remains humane.",
} as const;

export const navLinks = [
  { label: "Vision", href: "#vision" },
  { label: "Manifesto", href: "#manifesto" },
  { label: "Ideals", href: "#ideals" },
  { label: "Join", href: "#join" },
] as const;

export const heroContent = {
  eyebrow: "A movement for lok-kalyan",
  title: ["Trinetra", "Niti Dal"],
  italicWord: "Niti",
  subtitle:
    "Inspired by the symbolism of enlightened perception — where policy is guided not by noise, but by discernment, duty, and the welfare of all.",
  ctaPrimary: "Read the Manifesto",
  ctaSecondary: "Join the Movement",
} as const;

export const visionPillars = [
  {
    sanskrit: "Dharma",
    title: "Righteous Governance",
    description:
      "Public office as sacred trust. Laws made transparent, enforced fairly, and never above the citizen.",
  },
  {
    sanskrit: "Nyaya",
    title: "Justice for Every Citizen",
    description:
      "Swift courts, accountable policing, and institutions that protect the weak without fear or favour.",
  },
  {
    sanskrit: "Seva",
    title: "Service Before Self",
    description:
      "Leaders as servants of the republic — accessible, austere, and answerable at every level of administration.",
  },
  {
    sanskrit: "Lok-Kalyan",
    title: "Welfare of the People",
    description:
      "Economy that dignifies labour, nourishes families, and opens opportunity from village to metropolis.",
  },
] as const;

export const manifestoIntro = {
  eyebrow: "Our covenant with the republic",
  title: "The Manifesto",
  italicWord: "Manifesto",
  description:
    "Seven pillars drawn from timeless civic ideals — translated into actionable commitments for a modern India. No grand promises; only measurable resolve.",
} as const;

export const manifestoPillars = [
  {
    number: "01",
    title: "Transparent Governance",
    summary: "Open budgets, live dashboards, and anti-corruption mechanisms with citizen oversight.",
    points: [
      "Digital public audit of all flagship schemes",
      "Whistleblower protection with fast-track inquiry",
      "Elected representatives' asset declarations in plain language",
    ],
  },
  {
    number: "02",
    title: "Education & Knowledge",
    summary: "Quality schooling, vocational dignity, and research that serves national self-reliance.",
    points: [
      "One national scholarship gateway — merit and need combined",
      "Teacher training rooted in ethics and modern pedagogy",
      "Libraries and internet access in every block headquarters",
    ],
  },
  {
    number: "03",
    title: "Employment & Enterprise",
    summary: "Jobs through innovation, MSME strength, and fair contracts for workers.",
    points: [
      "Skill missions aligned to green and digital industries",
      "Credit access for women-led and rural enterprises",
      "Labour codes that protect dignity without killing enterprise",
    ],
  },
  {
    number: "04",
    title: "Rural & Agricultural Renewal",
    summary: "Prosperous villages, fair crop prices, and infrastructure that ends migration by distress.",
    points: [
      "Irrigation and storage cooperatives at district level",
      "Direct income support linked to sustainable practices",
      "Gram sabha authority over local resource contracts",
    ],
  },
  {
    number: "05",
    title: "Women's Safety & Dignity",
    summary: "Zero tolerance for violence; full participation in economy and governance.",
    points: [
      "24×7 women's helpline integrated with fast courts",
      "50% reservation in local governance bodies — effective, not symbolic",
      "Maternal health and childcare as national infrastructure",
    ],
  },
  {
    number: "06",
    title: "Environment & Heritage",
    summary: "Development that protects rivers, forests, and the cultural memory of the land.",
    points: [
      "Renewable energy targets with just transition for coal regions",
      "Urban planning that privileges walkability and public transit",
      "Revival of arts, crafts, and sacred geography as living heritage",
    ],
  },
  {
    number: "07",
    title: "National Confidence",
    summary: "A secure nation, respectful of diversity, firm in sovereignty, open to the world.",
    points: [
      "Modern defence with diplomatic restraint",
      "Uniform civil code debate through consensus, not coercion",
      "Cultural education that unites without erasing regional identity",
    ],
  },
] as const;

export const idealsContent = {
  eyebrow: "Principles, not personalities",
  title: "Our Ideals",
  italicWord: "Ideals",
  description:
    "We do not ask for blind devotion. We ask for citizens who read, question, and build — as the Upanishads teach: rise, awake, and stop not till the goal is reached.",
} as const;

export const ideals = [
  {
    title: "Foresight over Reaction",
    description:
      "Policy shaped by long horizons — like the rishi who reads the seasons before the storm, not after.",
  },
  {
    title: "Unity without Uniformity",
    description:
      "One nation, many voices. Diversity as strength, never as fault line for division.",
  },
  {
    title: "Austerity in Power",
    description:
      "Public wealth spent on public good. No spectacle, no excess — only results that endure.",
  },
  {
    title: "Youth as Co-Architects",
    description:
      "The next generation not as audience, but as authors of the manifesto they will inherit.",
  },
] as const;

export const ctaContent = {
  eyebrow: "The third eye opens with participation",
  title: "Join the Movement",
  italicWord: "Movement",
  description:
    "Whether you volunteer in your ward, advocate in your profession, or simply stay informed — the republic is built by those who show up.",
  primaryCta: "Become a Member",
  secondaryCta: "Volunteer Locally",
} as const;

export const footerContent = {
  disclaimer:
    "Trinetra Niti Dal is a registered political party committed to democratic process. This website is for informational purposes.",
  links: [
    { label: "Vision", href: "#vision" },
    { label: "Manifesto", href: "#manifesto" },
    { label: "Ideals", href: "#ideals" },
    { label: "Join", href: "#join" },
  ],
  copyright: `© ${new Date().getFullYear()} Trinetra Niti Dal. All rights reserved.`,
} as const;

export const company = {
  name: "SEMZON Engineering",
  shortName: "SEMZON",
  tagline: "Engineering Tomorrow's Industrial Excellence",
  founded: 1980,
  location: "Lahore, Pakistan",
  phone: "+92 3300044001",
  email: "info@semzoneng.com",
  website: "www.semzoneng.com",
  url: "https://www.semzoneng.com",
  countries: ["Pakistan", "China", "UAE", "Afghanistan"],
  description:
    "SEMZON Engineering delivers precision industrial machinery, automation systems, and turnkey manufacturing solutions across Pakistan, China, UAE, and Afghanistan since 1980.",
  keywords: [
    "industrial engineering",
    "custom machinery",
    "feed plants",
    "pellet systems",
    "industrial automation",
    "turnkey projects",
    "Lahore Pakistan",
    "SEMZON Engineering",
    "biomass energy",
    "plastic recycling",
    "organic fertilizer plants",
  ],
} as const;

export const stats = [
  { label: "Years of Experience", value: 45, suffix: "+" },
  { label: "Countries Served", value: 4, suffix: "+" },
  { label: "Projects Completed", value: 500, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We begin with deep discovery — understanding your production goals, constraints, and operational environment.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Our engineers develop precision layouts, 3D models, and technical specifications tailored to your requirements.",
  },
  {
    step: "03",
    title: "Engineering",
    description:
      "Detailed engineering with rigorous calculations, material selection, and compliance with international standards.",
  },
  {
    step: "04",
    title: "Manufacturing",
    description:
      "State-of-the-art fabrication in our Lahore facility with quality control at every production stage.",
  },
  {
    step: "05",
    title: "Installation",
    description:
      "Expert on-site commissioning and integration — ensuring seamless startup and operator training.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "Long-term maintenance, spare parts supply, and technical support to maximize equipment lifecycle value.",
  },
] as const;

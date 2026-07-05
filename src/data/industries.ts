export const industries = [
  {
    id: "agriculture",
    title: "Agriculture",
    description:
      "Grain handling, seed processing, and crop infrastructure that powers modern farming operations at industrial scale.",
    stat: "120+",
    statLabel: "Agri Projects",
  },
  {
    id: "feed",
    title: "Feed",
    description:
      "Complete feed milling ecosystems from raw material intake to finished pellet delivery for livestock and poultry.",
    stat: "85+",
    statLabel: "Feed Plants",
  },
  {
    id: "biomass",
    title: "Biomass",
    description:
      "Renewable energy systems converting agricultural waste into clean power through advanced combustion technology.",
    stat: "40+",
    statLabel: "Energy Systems",
  },
  {
    id: "fertilizer",
    title: "Fertilizer",
    description:
      "Organic and compound fertilizer production facilities supporting sustainable agricultural growth worldwide.",
    stat: "35+",
    statLabel: "Fertilizer Plants",
  },
  {
    id: "recycling",
    title: "Recycling",
    description:
      "Plastic and material recovery systems driving circular economy manufacturing and waste reduction.",
    stat: "25+",
    statLabel: "Recycling Lines",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Custom machinery and automation solutions for diverse manufacturing sectors requiring precision and reliability.",
    stat: "200+",
    statLabel: "Custom Machines",
  },
] as const;

export const innovationPillars = [
  {
    title: "Smart Automation",
    description:
      "Industry 4.0 integration with real-time monitoring, predictive maintenance, and autonomous process control.",
    icon: "cpu" as const,
  },
  {
    title: "Energy Efficiency",
    description:
      "Engineering systems that minimize power consumption while maximizing output through optimized mechanical design.",
    icon: "zap" as const,
  },
  {
    title: "Sustainable Engineering",
    description:
      "Biomass, recycling, and organic solutions that align industrial growth with environmental responsibility.",
    icon: "leaf" as const,
  },
] as const;

export const globalLocations = [
  { country: "Pakistan", city: "Lahore", role: "Headquarters", x: 68, y: 42 },
  { country: "China", city: "Xinjiang", role: "Partnership Hub", x: 72, y: 32 },
  { country: "UAE", city: "Dubai", role: "Regional Office", x: 58, y: 48 },
  { country: "Afghanistan", city: "Kabul", role: "Operations", x: 62, y: 36 },
] as const;

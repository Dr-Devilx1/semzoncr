export type ProjectCategory =
  | "all"
  | "feed"
  | "pellet"
  | "biomass"
  | "automation"
  | "recycling";

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  location: string;
  year: number;
  capacity: string;
  description: string;
  highlights: string[];
  image: string;
}

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "feed", label: "Feed Plants" },
  { id: "pellet", label: "Pellet Systems" },
  { id: "biomass", label: "Biomass Energy" },
  { id: "automation", label: "Automation" },
  { id: "recycling", label: "Recycling" },
];

export const projects: Project[] = [
  {
    id: "punjab-feed-complex",
    title: "Punjab Integrated Feed Complex",
    category: "feed",
    location: "Multan, Pakistan",
    year: 2023,
    capacity: "40 TPH",
    description:
      "A complete 40-ton-per-hour feed milling facility with automated raw material intake, grinding, mixing, and pelleting — serving one of Punjab's largest poultry integrators.",
    highlights: [
      "Automated dosing system",
      "Twin-screw extrusion line",
      "SCADA monitoring",
    ],
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200&q=80",
  },
  {
    id: "kabul-poultry-feed",
    title: "Kabul Poultry Feed Plant",
    category: "feed",
    location: "Kabul, Afghanistan",
    year: 2021,
    capacity: "15 TPH",
    description:
      "Turnkey feed plant installation for Afghanistan's growing poultry sector, including grain storage silos, hammer mills, and pellet coolers with full operator training.",
    highlights: [
      "Cross-border logistics",
      "Silo storage system",
      "Local operator training",
    ],
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=1200&q=80",
  },
  {
    id: "xinjiang-biomass-pellet",
    title: "Xinjiang Biomass Pellet Line",
    category: "pellet",
    location: "Xinjiang, China",
    year: 2022,
    capacity: "8 TPH",
    description:
      "High-capacity biomass pelletizing line processing agricultural residue into renewable fuel pellets, integrated with drying and cooling systems.",
    highlights: [
      "Ring die pellet mill",
      "Automated cooling",
      "Dust collection system",
    ],
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80",
  },
  {
    id: "dubai-recycling-line",
    title: "Dubai Plastic Recycling Facility",
    category: "recycling",
    location: "Dubai, UAE",
    year: 2024,
    capacity: "2 TPH",
    description:
      "Complete PET and HDPE recycling line with shredding, washing, extrusion, and pelletizing — supporting UAE circular economy initiatives.",
    highlights: [
      "Multi-material processing",
      "Water recycling loop",
      "Quality pellet output",
    ],
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b782?w=1200&q=80",
  },
  {
    id: "lahore-fertilizer-plant",
    title: "Lahore Organic Fertilizer Plant",
    category: "biomass",
    location: "Lahore, Pakistan",
    year: 2020,
    capacity: "10 TPH",
    description:
      "Organic fertilizer production facility with composting tunnels, granulation drums, and automated packaging for sustainable agriculture markets.",
    highlights: [
      "Composting technology",
      "Granulation system",
      "Automated packaging",
    ],
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
  },
  {
    id: "sindh-automation-upgrade",
    title: "Sindh Feed Mill Automation",
    category: "automation",
    location: "Hyderabad, Pakistan",
    year: 2024,
    capacity: "25 TPH",
    description:
      "Full PLC and SCADA retrofit of an existing feed mill — upgrading manual controls to smart factory automation with real-time production analytics.",
    highlights: [
      "PLC retrofit",
      "Real-time analytics",
      "Remote monitoring",
    ],
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80",
  },
];

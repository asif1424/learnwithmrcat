// Each subject gets its own page at /subjects/<slug>.
// `icon` is the name of an icon in src/components/Icon.astro.
export const subjects = [
  {
    slug: "mathematics",
    name: "Mathematics",
    icon: "sigma",
    summary: "Numbers, algebra, geometry and calculus — explained one idea at a time.",
  },
  {
    slug: "gre",
    name: "GRE Prep",
    icon: "target",
    summary: "Quant strategies, verbal reasoning and daily high-frequency vocabulary.",
  },
  {
    slug: "statistics",
    name: "Statistics",
    icon: "chart",
    summary: "Probability, data and inference without the jargon.",
  },
  {
    slug: "ai",
    name: "Artificial Intelligence",
    icon: "spark",
    summary: "How machines learn, from linear models to neural networks.",
  },
  {
    slug: "physics",
    name: "Physics",
    icon: "atom",
    summary: "The laws behind motion, energy, light and everyday things.",
  },
  {
    slug: "finance",
    name: "Finance",
    icon: "coin",
    summary: "Money, markets, interest and investing — the essentials.",
  },
  {
    slug: "history",
    name: "History",
    icon: "column",
    summary: "The ideas, people and events that shaped our world.",
  },
];

export const getSubject = (slug) => subjects.find((s) => s.slug === slug);

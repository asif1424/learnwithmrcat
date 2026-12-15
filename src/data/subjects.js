// Each subject gets its own page at /subjects/<slug>.
// `short` is the compact label used in tight spaces (e.g. the homepage strip).
// `icon` is the name of an icon in src/components/Icon.astro.
export const subjects = [
  {
    slug: "mathematics",
    name: "Mathematics",
    short: "Maths",
    icon: "sigma",
    summary: "Algebra, geometry, calculus, linear algebra and number theory.",
  },
  {
    slug: "statistics",
    name: "Statistics & Probability",
    short: "Statistics",
    icon: "bell",
    summary: "Probability, distributions, inference and regression.",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    short: "ML",
    icon: "spark",
    summary: "How machines learn from data, from regression to clustering.",
  },
  {
    slug: "deep-learning",
    name: "Deep Learning",
    short: "Deep Learning",
    icon: "network",
    summary: "Neural networks, CNNs, transformers and generative models.",
  },
  {
    slug: "quantitative-finance",
    name: "Quantitative Finance",
    short: "Quant Finance",
    icon: "trend",
    summary: "Financial engineering, portfolios, derivatives and risk.",
  },
  {
    slug: "gre-quant",
    name: "GRE Quant",
    short: "GRE Quant",
    icon: "calculator",
    summary: "GRE maths with exam strategies and practice.",
  },
  {
    slug: "gre-verbal",
    name: "GRE Verbal",
    short: "GRE Verbal",
    icon: "text",
    summary: "Vocabulary, text completion and reading comprehension.",
  },
];

export const getSubject = (slug) => subjects.find((s) => s.slug === slug);

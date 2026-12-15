// Courses group lessons inside a subject into an ordered path.
// Each course gets a page at /subjects/<subject>/<slug>.
// A lesson joins a course with `course: <slug>` in its frontmatter; `order` sets its position.
export const courses = [
  {
    slug: "number-systems-arithmetic",
    subject: "mathematics",
    title: "Number Systems & Arithmetic",
    summary:
      "The foundations every other topic builds on: the types of numbers, place value, order of operations, divisibility, primes, HCF and LCM, and fractions, decimals and percentages.",
    level: "Beginner",
    outcomes: [
      "Tell natural, whole, integer, rational, irrational and real numbers apart",
      "Read and convert numbers in base 10, base 2 and base 16",
      "Evaluate any expression in the right order",
      "Test divisibility by 2 to 11 in your head",
      "Break numbers into primes and find HCF and LCM",
      "Move freely between fractions, decimals and percentages",
    ],
  },
];

export const getCourse = (slug) => courses.find((c) => c.slug === slug);
export const coursesFor = (subjectSlug) => courses.filter((c) => c.subject === subjectSlug);

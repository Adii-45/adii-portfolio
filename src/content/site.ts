/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT — edit this file to fill in your real details.
 *  Everything in [brackets] is a placeholder from the design.
 *  No fake numbers are shipped: counters only animate once you
 *  replace "[N]" with a real number.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Aditya Kumar Nayak",
  first: "Aditya",
  last: "Nayak",
  handle: "aditya",
  role: "Designer × Developer",
  city: "[CITY]",
  country: "India",
  est: "[YEAR]",
  timezone: "Asia/Kolkata",
  tzLabel: "IST",

  /** Portrait in /public (About bento, About hero, Contact) */
  photo: "/aditya.jpg",

  /** Shown on screen */
  email: "[your@email.com]",
  /** Used for mailto: links */
  emailHref: "mailto:hello@example.com",
  /** Put your CV at /public/cv.pdf and change this to "/cv.pdf" */
  cvHref: "#",

  description:
    "I design interfaces people enjoy and build them in code that holds up — product design, front-end and motion, end to end.",

  availability: {
    open: true,
    label: "Available for freelance",
    /** e.g. "Taking 2 new projects from March." */
    headline: "Taking [N] new projects from [Month].",
    /** slots filled / total for the little bar on the contact page */
    filled: 2,
    total: 3,
    openFor: "[MONTH] '26",
  },

  current: "Building [current project] and learning [thing].",

  stats: {
    projectsShipped: "[N]",
    years: "[N]",
  },

  socials: [
    { name: "LinkedIn", short: "LinkedIn", handle: "[handle]", href: "#" },
    { name: "GitHub", short: "GitHub", handle: "[handle]", href: "#" },
    { name: "Dribbble", short: "Dribbble", handle: "[handle]", href: "#" },
    { name: "X / Twitter", short: "X", handle: "[handle]", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work", n: "01" },
  { label: "About", href: "/about", n: "02" },
  { label: "Playground", href: "/playground", n: "03", short: "Lab" },
  { label: "Contact", href: "/contact", n: "04" },
] as const;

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
  city: "Bengaluru",
  country: "India",
  est: "[YEAR]",
  timezone: "Asia/Kolkata",
  tzLabel: "IST",

  /** Portrait in /public (About bento, About hero, Contact) */
  photo: "/aditya.jpg",

  /** Shown on screen */
  email: "adi.nayak45@gmail.com",
  /** Used for mailto: links */
  emailHref: "mailto:adi.nayak45@gmail.com",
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
    { name: "LinkedIn", short: "LinkedIn", handle: "in/adityanayak45", href: "https://www.linkedin.com/in/adityanayak45/" },
    { name: "GitHub", short: "GitHub", handle: "@Adii-45", href: "https://github.com/Adii-45" },
    { name: "Dribbble", short: "Dribbble", handle: "@adi-nayak45", href: "https://dribbble.com/adi-nayak45" },
    // TODO: add your X handle + URL
    { name: "X / Twitter", short: "X", handle: "[handle]", href: "#" },
  ],
} as const;

export const nav = [
  { label: "Work", href: "/work", n: "01" },
  { label: "About", href: "/about", n: "02" },
  { label: "Playground", href: "/playground", n: "03", short: "Lab" },
  { label: "Contact", href: "/contact", n: "04" },
] as const;

/** Open real external profiles in a new tab; "#" placeholders stay inert. */
export const extLink = (href: string) =>
  href.startsWith("http") ? ({ target: "_blank", rel: "noopener noreferrer" } as const) : {};

// Shared easing and variants.
export const EASE = [0.22, 1, 0.36, 1]; // long, soft out
export const EASE_IO = [0.76, 0, 0.24, 1]; // the curtain / page-turn curve

// Case study: wipes up from the bottom like a page being pulled over the site.
export const dossierVariants = {
  enter: { clipPath: "inset(100% 0% 0% 0%)" },
  center: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.95, ease: EASE_IO } },
  exit: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.7, ease: EASE_IO } },
};

export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };
export const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

/**
 * Site-wide links. Swap the placeholders for real destinations.
 * `bookCall` points at the closing "Let's build your outbound system"
 * section until a scheduling link (Cal.com, Calendly, ...) is added.
 */
export const site = {
  name: "Pipewright",
  links: {
    bookCall: "#contact",
    linkedin: "#",
    x: "#",
  },
  nav: [
    { label: "How it works", href: "#how-it-works" },
    { label: "What we build", href: "#what-we-build" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

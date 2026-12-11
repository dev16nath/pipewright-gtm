import { site } from "@/lib/site";
import { vars } from "@/lib/style";
import { LOGO_H, LOGO_LETTERS, LOGO_MARK, LOGO_W } from "@/components/ui/logoPaths";
import s from "./Footer.module.css";

const COLUMNS = [
  { heading: "Pipewright", links: site.nav },
  {
    heading: "Talk to us",
    links: [
      { label: "Book a call", href: site.links.bookCall },
      { label: "LinkedIn", href: site.links.linkedin },
      { label: "X", href: site.links.x },
    ],
  },
];

const VIEWBOX = `0 0 ${LOGO_W} ${LOGO_H}`;

/* The letters as a CSS mask, so the hover light only ever lands inside them. */
const LETTER_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}">${LOGO_LETTERS.map((d) => `<path d="${d}"/>`).join("")}</svg>`,
)}")`;

/**
 * 11 Footer (Figma 168:2225), closed with the full-width wordmark.
 * The wordmark replays the intro when it scrolls in (the wheel sweeps,
 * the letters rise, one band of light crosses them); on hover a mint
 * light follows the pointer through the letters (see footerLight.ts).
 */
export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.top}>
        <div className={s.about}>
          <p className={s.tagline}>GTM engineering for B2B SaaS</p>
          <p className={s.note}>Built in six weeks, then handed to your team.</p>
        </div>
        <nav className={s.links} aria-label="Footer">
          {COLUMNS.map((column) => (
            <div key={column.heading} className={s.column}>
              <p className={s.heading}>{column.heading}</p>
              <ul className={s.list}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={s.link}>
                      <span className={s.linkLabel}>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={s.meta}>
        <p>© 2026 Pipewright</p>
        <a href="#top" className={s.toTop}>
          Back to top
          <svg className={s.arrow} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 10.5V1.5M6 1.5L2 5.5M6 1.5L10 5.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </a>
      </div>

      <div className={s.word} role="img" aria-label="Pipewright" data-trigger data-spot>
        <svg className={s.wheel} viewBox="0 0 21.6 21.6" fill="none" aria-hidden="true">
          <path d={LOGO_MARK} fill="#4FF0B0" fillRule="evenodd" clipRule="evenodd" />
        </svg>
        <svg className={s.letters} viewBox={VIEWBOX} fill="none" aria-hidden="true">
          <defs>
            {/* one gradient across the whole word, so every letter fades the same */}
            <linearGradient id="footer-ghost" gradientUnits="userSpaceOnUse" x1="0" y1="2.6" x2="0" y2="24">
              <stop offset="0" stopColor="#363634" />
              <stop offset="1" stopColor="#242423" />
            </linearGradient>
          </defs>
          <g fill="url(#footer-ghost)">
            {LOGO_LETTERS.map((d, i) => (
              <path key={i} d={d} className={s.letter} style={vars({ "--i": i })} />
            ))}
          </g>
        </svg>
        <span className={s.light} style={{ maskImage: LETTER_MASK, WebkitMaskImage: LETTER_MASK }} aria-hidden="true">
          <span className={s.band} />
          <span className={s.glow} data-spot-glow />
        </span>
      </div>
    </footer>
  );
}

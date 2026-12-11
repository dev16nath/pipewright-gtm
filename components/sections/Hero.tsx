import { site } from "@/lib/site";
import { cx, vars } from "@/lib/style";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { Staircase } from "@/components/ui/Staircase";
import { WordReveal } from "@/components/motion/WordReveal";
import s from "./Hero.module.css";

/** 01 Hero (Figma 168:1705) */
export function Hero() {
  return (
    <header className={s.hero}>
      <nav className={s.nav} aria-label="Primary">
        <a href="#top" className={s.logo} aria-label="Pipewright home" data-nav-logo>
          <Logo />
        </a>
        <div className={s.strip} data-glide>
          {site.nav.map((item, i) => (
            <span key={item.href} className={cx(s.navSlot, s.navItem)} style={vars({ "--ni": i })} data-glide-item>
              <Button href={item.href} variant="nav">
                {item.label}
              </Button>
            </span>
          ))}
          <span className={s.navSlot} style={vars({ "--ni": site.nav.length })}>
            <Button href={site.links.bookCall}>Book a call</Button>
          </span>
          <span className={s.glide} aria-hidden="true" data-glide-hl />
        </div>
      </nav>

      <div className={s.copy}>
        <div className={s.text}>
          <h1 className={s.title}>
            <WordReveal lines={["Outbound systems", "for B2B SaaS."]} />
          </h1>
          <p className={s.lede}>
            Signal-based outbound across Clay, your CRM and your sequencer. Built in six weeks, then handed to your team.
          </p>
        </div>
        <div className={s.cta}>
          <Button href={site.links.bookCall}>Book a call</Button>
        </div>
      </div>

      <div className={s.graphic}>
        <Staircase play="load" />
      </div>
    </header>
  );
}

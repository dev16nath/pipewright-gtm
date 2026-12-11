import { site } from "@/lib/site";
import { delay } from "@/lib/style";
import { Button } from "@/components/ui/Button";
import { Staircase } from "@/components/ui/Staircase";
import { WordReveal } from "@/components/motion/WordReveal";
import s from "./FinalCta.module.css";

/** 10 Final CTA (Figma 168:2205) */
export function FinalCta() {
  return (
    <section id="contact" className={s.cta} aria-labelledby="cta-title">
      <div className={s.copy}>
        <h2 id="cta-title" className={s.title} data-trigger>
          <WordReveal lines={["Let’s build your", "outbound system."]} play="scroll" />
        </h2>
        <p className={s.lede} data-reveal style={delay(80)}>
          Book a 30-minute call. We’ll look at your market and tell you what we would build.
        </p>
      </div>
      <div className={s.actions} data-reveal style={delay(160)}>
        <Button href={site.links.bookCall}>Book a call</Button>
      </div>
      <div className={s.graphic}>
        <Staircase play="reveal" />
      </div>
    </section>
  );
}

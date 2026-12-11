import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqList } from "./FaqList";
import s from "./Faq.module.css";

const QUESTIONS = [
  {
    q: "Do we need to hire an SDR?",
    a: "No. The system finds and reaches accounts. Your team handles the replies and the calls.",
  },
  {
    q: "Which tools do you use?",
    a: "Clay, your CRM and your sequencer. If you already pay for them, we build on what you have.",
  },
  {
    q: "What happens after week six?",
    a: "You own everything. Run it yourselves with the playbook, or keep us on a monthly retainer.",
  },
  {
    q: "Who writes the emails?",
    a: "We do, for each signal. Your team reviews every sequence before it goes out.",
  },
  {
    q: "How much of our time does it take?",
    a: "One hour a week for the review, plus access to your tools.",
  },
  {
    q: "Who is this for?",
    a: "B2B SaaS teams from seed to Series B selling to other businesses.",
  },
];

/**
 * 09 FAQ (Figma 168:2157). Copy from Figma; the layout is the accordion
 * direction the client picked (heading pinned left, questions right)
 * instead of the Figma two-column grid.
 */
export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className={s.layout}>
        <SectionHeading
          id="faq-title"
          className={s.heading}
          lines={["Questions."]}
          sub="If yours isn’t here, bring it to the call."
        />
        <FaqList items={QUESTIONS} />
      </div>
    </section>
  );
}

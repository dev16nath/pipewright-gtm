import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { Comparison } from "@/components/sections/Comparison";
import { SixWeeks } from "@/components/sections/SixWeeks";
import { WhatYouOwn } from "@/components/sections/WhatYouOwn";
import { Engagement } from "@/components/sections/Engagement";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div id="top" className="page">
      <Hero />
      <main>
        <Problem />
        <HowItWorks />
        <WhatWeBuild />
        <Comparison />
        <SixWeeks />
        <WhatYouOwn />
        <Engagement />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

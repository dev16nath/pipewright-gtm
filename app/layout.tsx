import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { Intro, introController } from "@/components/motion/Intro";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Pipewright: Outbound systems for B2B SaaS",
  description:
    "Signal-based outbound across Clay, your CRM and your sequencer. Built in six weeks, then handed to your team.",
  openGraph: {
    title: "Pipewright: Outbound systems for B2B SaaS",
    description:
      "Signal-based outbound across Clay, your CRM and your sequencer. Built in six weeks, then handed to your team.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1c1c1b",
  colorScheme: "dark",
};

// Runs before first paint: flags JS (so scroll-reveal content never flashes
// in, and stays visible without JS) and decides whether the welcome intro
// plays. It is skipped for reduced motion and for deep links like /#faq.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');
try{if(!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <Intro />
        {children}
        <script dangerouslySetInnerHTML={{ __html: introController }} />
        <RevealObserver />
      </body>
    </html>
  );
}

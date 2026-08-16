import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Toolkit } from "@/components/sections/Toolkit";
import { Timeline } from "@/components/sections/Timeline";
import { Contact } from "@/components/sections/Contact";
import { Ticker } from "@/components/ui/Ticker";
import { home } from "@/content/site";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Ticker
        items={home.tickers.top}
        className="border-ink bg-amber text-ink"
      />
      <About />
      <Ticker
        items={home.tickers.mid}
        className="border-ink bg-accent text-bone"
        reverse
      />
      <Work />
      <Toolkit />
      <Ticker
        items={home.tickers.low}
        className="border-ink bg-flare text-ink"
      />
      <Timeline />
      <Contact />
    </main>
  );
}

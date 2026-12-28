import { useState } from 'react';
import { EventsListSection } from './components/EventsListSection';
import { FaqSection } from './components/FaqSection';
import { GallerySection } from './components/GallerySection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PackagesGridSection } from './components/PackagesGridSection';
import { PartnershipsSection } from './components/PartnershipsSection';
import { QuoteCtaSection } from './components/QuoteCtaSection';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { SiteHero } from './components/SiteHero';
import { WhyBookDirectSection } from './components/WhyBookDirectSection';
import { WhyHostsChooseSection } from './components/WhyHostsChooseSection';

export default function App() {
  const [prefillPackage, setPrefillPackage] = useState<string | null>(null);
  const [prefillEvent, setPrefillEvent] = useState<string | null>(null);

  const scrollToQuote = () => {
    const el = document.getElementById('orcamento');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPackage = (pkgTitle: string) => {
    setPrefillPackage(pkgTitle);
    scrollToQuote();
  };

  const handleSelectEvent = (eventTitle: string) => {
    setPrefillEvent(eventTitle);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[hsl(var(--cream))] text-[hsl(var(--espresso))]">
      <SiteHeader onQuoteClick={scrollToQuote} onSelectEvent={handleSelectEvent} />

      <main id="main" className="flex-1">
        <SiteHero onQuoteClick={scrollToQuote} />
        <HowItWorksSection onStartClick={scrollToQuote} />
        <PackagesGridSection onSelectPackage={handleSelectPackage} />
        <WhyBookDirectSection onQuoteClick={scrollToQuote} />
        <PartnershipsSection onQuoteEvent={handleSelectPackage} />
        <EventsListSection onSelectEvent={handleSelectEvent} />
        <WhyHostsChooseSection />
        <GallerySection />
        <FaqSection />
        <ServiceAreaSection onQuoteClick={scrollToQuote} />
        <QuoteCtaSection
          prefillPackage={prefillPackage}
          prefillEvent={prefillEvent}
        />
      </main>

      <SiteFooter onQuoteClick={scrollToQuote} />
    </div>
  );
}

'use client';

import SlideIn from './SlideIn';
import SummaryCard from './SummaryCard';
import ContactCard from './ContactCard';
import MapCard from './MapCard';
import LanguageCard from './LanguageCard';

export default function AboutPage() {
  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-4 md:py-12">
      {/* Row 1: Summary + Contact */}
      <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-4 mb-4">
        <SlideIn index={0} className="w-full lg:w-auto">
          <SummaryCard />
        </SlideIn>
        <SlideIn index={1} className="w-full lg:w-auto flex justify-center">
          <ContactCard />
        </SlideIn>
      </div>

      {/* Row 2: Map + Language */}
      <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-4">
        <SlideIn index={2} duration={0.9} className="w-full lg:w-auto flex justify-center">
          <MapCard />
        </SlideIn>
        <SlideIn index={3} className="w-full lg:w-auto">
          <LanguageCard />
        </SlideIn>
      </div>
    </div>
  );
}

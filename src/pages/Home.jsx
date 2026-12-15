import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { Hero } from '../components/sections/Hero.jsx';
import { AboutPreview } from '../components/sections/AboutPreview.jsx';
import { ServicesSection } from '../components/sections/ServicesSection.jsx';
import { WhyChooseSection } from '../components/sections/WhyChooseSection.jsx';
import { ApproachSection } from '../components/sections/ApproachSection.jsx';
import { CTASection } from '../components/sections/CTASection.jsx';

export function Home() {
  useDocumentTitle(
    'ApeLogix — GRC Solutions, ISO Audits & Cybersecurity Consulting',
    'Apelogix Solutions provides institutional-grade GRC solutions, ISO audits, Ethical AI consulting, Data Protection, vCISO advisory, and IT Project Strategy.'
  );

  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesSection />
      <WhyChooseSection />
      <ApproachSection />
      <CTASection />
    </>
  );
}

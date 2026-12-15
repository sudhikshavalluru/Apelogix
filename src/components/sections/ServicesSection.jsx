import { ArrowRight } from 'lucide-react';
import { SERVICES_DATA } from '../../data/services.js';
import { Button } from '../common/Button.jsx';
import { SectionHeading } from '../common/SectionHeading.jsx';
import { ServiceCard } from '../common/ServiceCard.jsx';

export function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            kicker="Our Practice Areas"
            title="Specialized GRC & Cybersecurity Services"
            description="Six focused consulting practices engineered to strengthen governance, prepare for institutional audits, and protect enterprise digital assets."
          />

          <Button
            to="/services"
            variant="secondary"
            size="md"
            className="self-start lg:self-auto"
          >
            <span>View Full Service Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

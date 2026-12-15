import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { SERVICE_CATEGORIES, SERVICES_DATA } from '../data/services.js';
import { VISUAL_ASSETS } from '../data/company.js';
import { PageHero } from '../components/sections/PageHero.jsx';
import { ApproachSection } from '../components/sections/ApproachSection.jsx';
import { CTASection } from '../components/sections/CTASection.jsx';
import { ServiceIcon } from '../components/common/ServiceIcon.jsx';
import { Button } from '../components/common/Button.jsx';

export function Services() {
  useDocumentTitle(
    'Services — ApeLogix | GRC, ISO Audits, Ethical AI, Data Protection & vCISO',
    'Explore Apelogix Solutions services: GRC Solutions, ISO Audits, Ethical AI Consulting, Data Protection, vCISO Consultancy, and IT Project Strategy.'
  );

  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeCategory);

  return (
    <>
      <PageHero
        kicker="Our Services"
        title="Specialized Consulting Across"
        highlight="GRC, Audits, Privacy & Security."
        description="Six core advisory practices designed to protect digital assets, satisfy institutional auditors, and embed security-first governance across your technology operations."
        imageSrc={VISUAL_ASSETS.servicesHero}
        imageAlt="Enterprise security auditors reviewing compliance architecture and governance plans"
        currentPageLabel="Services"
      />

      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-900">
                Practice Directory
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Showing{' '}
                <span className="font-mono font-medium text-navy-800 tabular-nums">
                  {filteredServices.length}
                </span>{' '}
                of{' '}
                <span className="font-mono font-medium text-navy-800 tabular-nums">
                  {SERVICES_DATA.length}
                </span>{' '}
                advisory services
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter services by practice area"
              className="inline-flex flex-wrap items-center gap-1 bg-white border border-slate-200 p-1"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'text-slate-600 hover:text-navy-900 hover:bg-slate-50'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 bg-white border border-slate-200 hover:border-navy-300 transition-colors duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between bg-white">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-6">
                        <div className="w-12 h-12 bg-navy-900 text-white flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.icon} className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
                          Service {service.index}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-navy-600 mb-1.5">
                        {service.categoryLabel}
                      </p>

                      <h3 className="font-display text-2xl font-bold text-navy-900 mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm text-slate-700 leading-relaxed mb-4">
                        {service.shortDescription}
                      </p>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.overview}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-500 mb-1.5">
                        Aligned Standards &amp; Scope
                      </p>
                      <p className="font-mono text-xs text-navy-700 leading-relaxed">
                        {service.standards.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-8 lg:p-10 bg-slate-50/60 flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-base font-bold text-navy-900 mb-5">
                        Key Engagement Deliverables
                      </h4>

                      <ul className="divide-y divide-slate-200">
                        {service.deliverables.map((deliverable) => (
                          <li
                            key={deliverable}
                            className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0"
                          >
                            <span className="w-5 h-5 bg-navy-100 text-navy-700 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span className="text-sm text-slate-700 leading-relaxed">
                              {deliverable}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-slate-500">
                        Tailored to your risk profile, architecture, and audit timeline.
                      </p>

                      <Button
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="primary"
                        size="md"
                      >
                        <span>Inquire About {service.title}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ApproachSection />

      <CTASection
        kicker="Custom Advisory Scope"
        title="Need a Tailored Compliance or Security Engagement?"
        description="Speak directly with our certified auditors to map out a practical scope aligned with your organization's regulatory and technical requirements."
        showServicesButton={false}
      />
    </>
  );
}

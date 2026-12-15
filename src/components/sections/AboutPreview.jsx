import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_INTRO, CONSULTING_CHALLENGES } from '../../data/company.js';
import { Button } from '../common/Button.jsx';
import { SectionHeading } from '../common/SectionHeading.jsx';

export function AboutPreview() {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker={COMPANY_INTRO.kicker}
              title={COMPANY_INTRO.heading}
              description={COMPANY_INTRO.lead}
            />

            <p className="mt-5 text-slate-600 text-base leading-relaxed">
              {COMPANY_INTRO.body}
            </p>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-4">
              <Button to="/about" variant="primary" size="md">
                <span>About ApeLogix</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="secondary" size="md">
                <span>Schedule a Consultation</span>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-8 lg:p-10">
            <h3 className="font-display text-xl font-bold text-navy-900 mb-2">
              Governance &amp; Security Challenges We Solve
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              Organizations engage ApeLogix when audit readiness, privacy compliance, or
              executive security leadership demands structured rigor.
            </p>

            <ul className="divide-y divide-slate-200">
              {CONSULTING_CHALLENGES.map((challenge) => (
                <li
                  key={challenge.id}
                  className="flex items-start gap-3.5 py-4 first:pt-2 last:pb-0"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-navy-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-slate-700 leading-relaxed">
                    {challenge.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

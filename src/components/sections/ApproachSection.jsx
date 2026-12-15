import { Search, ClipboardList, Compass, ShieldCheck, RefreshCw } from 'lucide-react';
import { APPROACH_STEPS } from '../../data/company.js';
import { SectionHeading } from '../common/SectionHeading.jsx';

const STEP_ICONS = [Search, ClipboardList, Compass, ShieldCheck, RefreshCw];

export function ApproachSection() {
  return (
    <section className="bg-navy-950 py-20 lg:py-24 relative overflow-hidden border-t border-navy-800">
      <div aria-hidden="true" className="absolute inset-0 bg-dashes pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          align="center"
          theme="dark"
          kicker="Our Approach"
          title="Structured Delivery From Assessment to Sustained Compliance"
          description="A clear five-stage advisory methodology tailored to your risk profile, operational tempo, and institutional audit expectations."
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {APPROACH_STEPS.map((phase, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <div
                key={phase.step}
                className="bg-navy-900/90 border border-navy-800 p-6 flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="relative w-14 h-14 bg-navy-800 border border-navy-600 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                  <span className="absolute -top-2.5 -right-2.5 w-6 h-6 bg-navy-500 text-white font-mono text-xs font-medium tabular-nums flex items-center justify-center">
                    {phase.step}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-white mb-2">
                  {phase.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {phase.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

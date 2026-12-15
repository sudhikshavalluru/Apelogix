import {
  Award,
  Shield,
  Users,
  SlidersHorizontal,
  FileCheck,
  Handshake,
} from 'lucide-react';
import {
  CREDENTIALS_LIST,
  VISUAL_ASSETS,
  WHY_CHOOSE_ITEMS,
} from '../../data/company.js';
import { ResilientImage } from '../common/ResilientImage.jsx';
import { SectionHeading } from '../common/SectionHeading.jsx';

function PillarIcon({ icon }) {
  const iconClass = 'w-5 h-5 text-navy-200';
  switch (icon) {
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
    case 'file-check':
      return <FileCheck className={iconClass} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={iconClass} aria-hidden="true" />;
    default:
      return <Shield className={iconClass} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section className="bg-navy-900 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-full">
            <div className="lg:sticky lg:top-24 h-full min-h-[380px] lg:max-h-[680px] relative overflow-hidden border border-navy-800">
              <ResilientImage
                src={VISUAL_ASSETS.whyChoose}
                alt="ApeLogix certified security consultants collaborating on enterprise audit planning"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-900/20"
              />

              <div className="absolute bottom-0 inset-x-0 p-7 lg:p-8">
                <p className="text-xs font-semibold text-navy-200 tracking-wide mb-2">
                  Certified Consultant Credentials
                </p>
                <p className="font-display text-lg font-bold text-white leading-snug mb-4">
                  Institutional governance guided by certified auditors and security practitioners.
                </p>
                <p className="text-xs font-mono text-navy-200 leading-relaxed">
                  {CREDENTIALS_LIST.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-navy-800 border border-navy-700/80 p-8 lg:p-12 flex flex-col justify-center">
            <SectionHeading
              theme="dark"
              kicker="Why Partner With ApeLogix"
              title="Built Around Your Context, Never Generic Templates"
              description="Security is not an afterthought at Apelogix Solutions. Every framework, policy, and risk control is tailored to your architecture and regulatory footprint."
              className="mb-10"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-navy-700">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-navy-900 p-6 hover:bg-navy-950 transition-colors duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-navy-800 border border-navy-700 flex items-center justify-center shrink-0">
                      <PillarIcon icon={item.icon} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

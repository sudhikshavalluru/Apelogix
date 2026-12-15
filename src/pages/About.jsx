import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import {
  COMPANY_INTRO,
  CREDENTIALS_LIST,
  VISUAL_ASSETS,
} from '../data/company.js';
import { SERVICES_DATA } from '../data/services.js';
import { PageHero } from '../components/sections/PageHero.jsx';
import { WhyChooseSection } from '../components/sections/WhyChooseSection.jsx';
import { CTASection } from '../components/sections/CTASection.jsx';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { Button } from '../components/common/Button.jsx';

const STANDARDS_MATRIX = [
  {
    domain: 'ISO Management Systems',
    frameworks: 'ISO/IEC 27001 · ISO 9001 · ISO 20000 · ISO 42001',
    detail:
      'End-to-end alignment, gap analysis, internal audit support, and certification readiness.',
  },
  {
    domain: 'Regulatory & GRC Frameworks',
    frameworks: 'SOC 2 · NIST · HIPAA',
    detail:
      'Enterprise risk registers, mitigating controls, compliance mapping, and policy governance.',
  },
  {
    domain: 'Global & Local Privacy Acts',
    frameworks: 'GDPR · DPDPA · CCPA / CPRA · IAAP Alignment',
    detail:
      'Data lifecycle hardening, asset classification, encryption, PIAs, and breach response design.',
  },
  {
    domain: 'AI & Engineering Governance',
    frameworks: 'Ethical AI Guardrails · VAPT · Secure SDLC / PDLC',
    detail:
      'Machine learning threat assessments, secure code reviews, cloud IAM validation, and DevOps controls.',
  },
];

export function About() {
  useDocumentTitle(
    'About Us — ApeLogix | GRC & Cybersecurity Consulting',
    'Learn about Apelogix Solutions, our certified GRC and cybersecurity consultants, standards expertise, and commitment to tailored security governance.'
  );

  return (
    <>
      <PageHero
        kicker="About Apelogix Solutions"
        title="Institutional Governance Built by"
        highlight="Certified Security Practitioners."
        description="Apelogix Solutions partners with organizations to build administrative governance, audit-ready compliance programs, and resilient cybersecurity operations tailored to real business context."
        imageSrc={VISUAL_ASSETS.aboutHero}
        imageAlt="ApeLogix advisory consultants discussing enterprise security governance in a glass boardroom"
        currentPageLabel="About Us"
      />

      <section className="bg-white py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <SectionHeading kicker="Who We Are" title={COMPANY_INTRO.heading} />

              <div className="mt-6 space-y-5 text-slate-600 text-base leading-relaxed">
                <p>{COMPANY_INTRO.lead}</p>
                <p>{COMPANY_INTRO.body}</p>
                <p>
                  Rather than applying generic corporate checklists, we evaluate your
                  specific risk profile, operational architecture, and budget to design
                  frameworks that hold up under scrutiny and support long-term growth.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-4">
                <Button to="/services" variant="primary" size="md">
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="secondary" size="md">
                  <span>Contact Our Auditors</span>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-navy-900 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    Certified Consulting Credentials
                  </h3>
                  <p className="text-xs text-slate-500">
                    Published qualifications across our advisory team
                  </p>
                </div>
              </div>

              <ul className="divide-y divide-slate-200 mb-6">
                {CREDENTIALS_LIST.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-center gap-3 py-3 text-sm font-medium text-navy-900"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-navy-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-slate-600 leading-relaxed pt-4 border-t border-slate-200">
                Our consultants bridge technical controls and executive decision-making,
                translating complex regulatory obligations into clear operational steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            kicker="Consulting & Cybersecurity Expertise"
            title="Standards Alignment & Domain Coverage"
            description="Practical advisory spanning international management standards, privacy legislation, executive security oversight, and secure technology delivery."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STANDARDS_MATRIX.map((area, index) => (
              <div
                key={area.domain}
                className="bg-white border border-slate-200 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      {area.domain}
                    </h3>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-xs font-mono font-medium text-navy-600 mb-3">
                    {area.frameworks}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {area.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white border border-slate-200 p-8">
            <h3 className="font-display text-lg font-bold text-navy-900 mb-4">
              Core Advisory Practices
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES_DATA.map((service) => (
                <div
                  key={service.id}
                  className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-b-0 sm:border-b-0"
                >
                  <span className="font-mono text-xs font-medium text-navy-500 tabular-nums mt-0.5">
                    {service.index}.
                  </span>
                  <div>
                    <div className="font-display text-sm font-bold text-navy-900">
                      {service.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {service.standards.join(' · ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />

      <CTASection
        kicker="Work With Us"
        title="Partner With an Extension of Your IT and Compliance Team"
        description="Reach out to discuss your upcoming ISO audit, GRC roadmap, privacy alignment, or vCISO leadership needs."
      />
    </>
  );
}

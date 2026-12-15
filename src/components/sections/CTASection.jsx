import { ArrowRight, LayoutGrid, ShieldCheck } from 'lucide-react';
import { Button } from '../common/Button.jsx';

export function CTASection({
  kicker = 'Ready to Strengthen Your Posture?',
  title = 'Speak With Our Certified Auditors and Security Consultants',
  description = 'Partner with Apelogix Solutions to establish institutional-grade GRC governance, prepare for ISO certification, or secure your enterprise technology roadmap.',
  showServicesButton = true,
}) {
  return (
    <section className="bg-navy-800 py-20 lg:py-24 relative overflow-hidden border-t border-navy-700">
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 opacity-[0.06] pointer-events-none select-none"
      >
        <ShieldCheck className="w-[380px] h-[380px] text-white" strokeWidth={1} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span aria-hidden="true" className="h-px w-8 bg-navy-400 shrink-0" />
          <span className="text-sm font-semibold text-navy-200 tracking-wide">
            {kicker}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-navy-400 shrink-0" />
        </div>

        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight mb-5">
          {title}
        </h2>

        <p className="text-slate-200 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/contact" variant="light" size="lg" className="w-full sm:w-auto">
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Button>

          {showServicesButton && (
            <Button
              to="/services"
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>Explore Services</span>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

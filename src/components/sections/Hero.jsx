import { motion } from 'motion/react';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { HERO_PILLARS, VISUAL_ASSETS } from '../../data/company.js';
import { Button } from '../common/Button.jsx';
import { ResilientImage } from '../common/ResilientImage.jsx';

export function Hero() {
  return (
    <section className="relative bg-white overflow-hidden flex flex-col">
      <div className="relative flex-1">
        <div className="absolute inset-0">
          <ResilientImage
            src={VISUAL_ASSETS.homeHero}
            alt="ApeLogix cybersecurity and GRC consultants reviewing compliance architecture in a modern advisory office"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/90 to-white/30 lg:to-white/15"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 border border-emerald-400 bg-emerald-50 px-4 py-1.5">
                <svg className="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <span className="text-xs font-semibold text-emerald-700 tracking-widest uppercase">
                  Enterprise Cybersecurity &amp; GRC Consulting &middot; Est. 2018.
                </span>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold text-navy-900 leading-[1.12] tracking-tight mb-6">
              Institutional Governance. Strict Compliance.{' '}
              <span className="text-navy-500">Resilient Security.</span>
            </h1>

            <p className="text-slate-700 text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl">
              Apelogix Solutions delivers institutional-grade GRC frameworks, ISO audit
              readiness, ethical AI governance, and dedicated cybersecurity consulting
              that satisfy institutional auditors and advance your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <Button to="/contact" variant="primary" size="lg">
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>

              <Button to="/services" variant="secondary" size="lg">
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                <span>Explore Services</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative bg-navy-900 border-t border-navy-800">
        <div className="max-w-7xl mx-auto px-6 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {HERO_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-navy-800 pt-4 sm:border-t-0 sm:pt-0"
              >
                <div className="font-display text-lg font-bold text-white">
                  {pillar.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { COMPANY_CONTACT, NAV_ITEMS } from '../../data/navigation.js';
import { SERVICES_DATA } from '../../data/services.js';
import { VISUAL_ASSETS } from '../../data/company.js';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 bg-dots text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-navy-800">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-5 focus-visible:outline-white"
              aria-label={`${COMPANY_CONTACT.brandName} — Home`}
            >
              <span className="bg-white px-2.5 py-1 flex items-center justify-center shrink-0">
                <img
                  src={VISUAL_ASSETS.logo}
                  alt={COMPANY_CONTACT.brandName}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                {COMPANY_CONTACT.brandName}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-300 max-w-md mb-6">
              Apelogix Solutions provides institutional-grade governance, comprehensive
              risk assessments, strict standards compliance alignments, and dedicated
              cybersecurity consulting to protect your digital assets.
            </p>

            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-navy-400 shrink-0" aria-hidden="true" />
                <span>{COMPANY_CONTACT.email}</span>
              </a>

              {COMPANY_CONTACT.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors w-fit"
                >
                  <Phone className="w-4 h-4 text-navy-400 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{phone.value}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            Copyright © {currentYear} {COMPANY_CONTACT.legalName}. All rights reserved.
          </p>
          <p className="text-slate-400">
            GRC Solutions · ISO Audits · Ethical AI · Data Protection · vCISO
          </p>
        </div>
      </div>
    </footer>
  );
}

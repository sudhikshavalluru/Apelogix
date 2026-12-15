import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon.jsx';

export function ServiceCard({ service, showDeliverables = false }) {
  return (
    <article className="bg-white border border-slate-200 hover:border-navy-300 p-7 flex flex-col justify-between card-lift group">
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-11 h-11 bg-navy-50 border border-navy-100 group-hover:bg-navy-800 group-hover:border-navy-800 flex items-center justify-center text-navy-700 group-hover:text-white transition-colors duration-200 shrink-0">
            <ServiceIcon name={service.icon} className="w-5 h-5" />
          </div>
          <span className="font-mono text-xs font-medium text-slate-400 tabular-nums">
            {service.index}
          </span>
        </div>

        <p className="text-xs font-medium text-navy-500 mb-1.5">{service.categoryLabel}</p>

        <h3 className="font-display text-xl font-bold text-navy-900 group-hover:text-navy-600 transition-colors mb-3">
          {service.title}
        </h3>

        <p className="text-slate-600 text-sm leading-relaxed mb-5">
          {service.shortDescription}
        </p>

        {showDeliverables && (
          <ul className="space-y-2 mb-6 pt-4 border-t border-slate-100">
            {service.deliverables.map((item) => (
              <li key={item} className="text-xs text-slate-600 leading-relaxed flex gap-2">
                <span className="text-navy-500 font-bold shrink-0" aria-hidden="true">
                  –
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
        <span className="text-xs text-slate-500 truncate">
          {service.standards.join(' · ')}
        </span>

        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-900 whitespace-nowrap shrink-0 group/link"
          aria-label={`Learn more about ${service.title}`}
        >
          <span>Learn More</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

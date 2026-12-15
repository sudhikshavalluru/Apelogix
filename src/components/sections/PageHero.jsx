import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ResilientImage } from '../common/ResilientImage.jsx';

export function PageHero({
  kicker,
  title,
  highlight,
  description,
  imageSrc,
  imageAlt,
  currentPageLabel,
}) {
  return (
    <section className="relative bg-white border-b border-slate-200 overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/92 to-white/35 lg:to-white/20"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-medium text-slate-600">
            <li>
              <Link to="/" className="hover:text-navy-700 transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li aria-current="page" className="text-navy-800 font-semibold">
              {currentPageLabel}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span aria-hidden="true" className="h-px w-8 bg-navy-600 shrink-0" />
            <span className="text-sm font-semibold text-navy-700 tracking-wide">
              {kicker}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold text-navy-900 leading-[1.15] tracking-tight mb-5">
            {title}{' '}
            {highlight && <span className="text-navy-500">{highlight}</span>}
          </h1>

          <p className="text-slate-700 text-base lg:text-lg leading-relaxed max-w-2xl">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}

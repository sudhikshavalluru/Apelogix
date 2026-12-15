import { ArrowLeft, LayoutGrid } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { Button } from '../components/common/Button.jsx';

export function NotFound() {
  useDocumentTitle(
    'Page Not Found — ApeLogix',
    'The page you requested could not be found on the ApeLogix website.'
  );

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="font-mono text-sm font-medium text-navy-500 tabular-nums mb-3">
          Error 404
        </p>
        <h1 className="font-display text-4xl lg:text-5xl font-bold text-navy-900 tracking-tight mb-5">
          Page Not Found
        </h1>
        <p className="text-slate-600 text-base lg:text-lg leading-relaxed max-w-xl mx-auto mb-10">
          The page you are looking for may have been moved or does not exist. Use the
          links below to return to the homepage or browse our advisory services.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button to="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Button>
          <Button to="/services" variant="secondary" size="md">
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            <span>Explore Services</span>
          </Button>
        </div>
      </div>
    </section>
  );
}

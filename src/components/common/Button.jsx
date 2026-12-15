import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  primary:
    'bg-navy-800 text-white hover:bg-navy-700 border border-navy-800 hover:border-navy-700',
  secondary:
    'bg-white text-navy-800 border-2 border-navy-200 hover:border-navy-600 hover:bg-navy-50/40',
  light:
    'bg-white text-navy-900 hover:bg-slate-100 border border-white font-bold',
  'outline-light':
    'bg-transparent text-white border-2 border-white/40 hover:border-white hover:bg-white/5',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs min-h-[40px]',
  md: 'px-6 py-3 text-sm min-h-[44px]',
  lg: 'px-8 py-4 text-base min-h-[48px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  to,
  href,
  target,
  rel,
  type = 'button',
  children,
  ...rest
}) {
  const baseClasses = [
    'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0',
    'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-500',
    'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={baseClasses} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    const safeRel = target === '_blank' ? rel ?? 'noopener noreferrer' : rel;
    return (
      <a href={href} target={target} rel={safeRel} className={baseClasses} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={baseClasses} {...rest}>
      {children}
    </button>
  );
}

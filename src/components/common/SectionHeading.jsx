export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  children,
}) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`${isCenter ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-3 mb-3 ${isCenter ? 'justify-center' : ''}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-8 shrink-0 ${isDark ? 'bg-navy-400' : 'bg-navy-500'}`}
        />
        <span
          className={`text-sm font-semibold tracking-wide ${
            isDark ? 'text-navy-200' : 'text-navy-600'
          }`}
        >
          {kicker}
        </span>
      </div>

      <h2
        className={`font-display text-3xl lg:text-4xl font-bold leading-tight tracking-tight ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}

      {children}
    </div>
  );
}

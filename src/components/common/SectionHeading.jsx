import { cn } from '../../utils/helpers';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            'inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] mb-3',
            light ? 'text-gold-light' : 'text-emerald'
          )}
        >
          <span className={cn('w-6 h-0.5 rounded-full', light ? 'bg-gold' : 'bg-emerald')} />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'text-2xl sm:text-3xl lg:text-[2.25rem] font-bold leading-tight',
          light ? 'text-white' : 'text-navy'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-3.5 text-base sm:text-[1.05rem] leading-relaxed',
            light ? 'text-navy-100' : 'text-ink-muted'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

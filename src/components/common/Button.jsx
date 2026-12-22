import { Link } from 'react-router-dom';
import { cn } from '../../utils/helpers';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-navy text-white hover:bg-navy-light focus:ring-navy shadow-sm',
    secondary: 'bg-emerald text-white hover:bg-emerald-dark focus:ring-emerald shadow-sm',
    gold: 'bg-gold text-navy-dark hover:bg-gold-light focus:ring-gold shadow-sm',
    outline: 'border border-navy/25 text-navy hover:bg-navy hover:text-white focus:ring-navy',
    outlineWhite: 'border border-white/40 text-white hover:bg-white hover:text-navy focus:ring-white',
    ghost: 'text-navy hover:bg-navy-50 focus:ring-navy',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  const classes = cn(base, variants[variant] || variants.primary, sizes[size] || sizes.md, className);

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}

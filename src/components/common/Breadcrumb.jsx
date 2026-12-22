import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumb({ items = [], light = false }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm">
      <Link
        to="/"
        className={`inline-flex items-center gap-1 transition-colors ${
          light ? 'text-navy-100 hover:text-gold' : 'text-ink-muted hover:text-navy'
        }`}
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className={`w-3.5 h-3.5 ${light ? 'text-navy-100/60' : 'text-ink-muted/60'}`} />
            {isLast || !item.path ? (
              <span className={`font-medium ${light ? 'text-gold-light' : 'text-navy'}`}>{item.label}</span>
            ) : (
              <Link
                to={item.path}
                className={`transition-colors ${
                  light ? 'text-navy-100 hover:text-gold' : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

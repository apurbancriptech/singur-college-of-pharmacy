import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';

export default function BackToTop() {
  const scrollY = useScrollPosition();
  const visible = scrollY > 400;

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-navy text-white shadow-card-hover border border-white/15 flex items-center justify-center hover:bg-emerald transition-colors"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}

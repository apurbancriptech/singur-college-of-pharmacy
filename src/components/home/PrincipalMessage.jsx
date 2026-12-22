import { Quote, ArrowRight } from 'lucide-react';
import { leadershipMessages } from '../../data/institution';
import Button from '../common/Button';

export default function PrincipalMessage() {
  const { principal } = leadershipMessages;

  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="bg-surface rounded-3xl border border-line p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/5] border border-line">
              <img
                src={principal.image}
                alt={principal.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald mb-3">
              <Quote className="w-4 h-4" />
              Principal&apos;s Message
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-snug">
              &ldquo;{principal.excerpt}&rdquo;
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              {principal.fullMessage[0]}
            </p>
            <div className="mt-6 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-navy">{principal.name}</h3>
                <p className="text-sm text-emerald font-medium">{principal.designation}</p>
                <p className="text-xs text-ink-muted">{principal.qualification}</p>
              </div>
              <Button to="/principal-message" variant="primary">
                Read Full Message
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

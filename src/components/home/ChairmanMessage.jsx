import { Quote, ArrowRight } from 'lucide-react';
import { leadershipMessages } from '../../data/institution';
import Button from '../common/Button';

export default function ChairmanMessage() {
  const { chairman } = leadershipMessages;

  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-8 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald mb-3">
              <Quote className="w-4 h-4" />
              Chairman&apos;s Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy leading-snug">
              &ldquo;{chairman.excerpt}&rdquo;
            </h2>
            <p className="mt-4 text-base text-ink-muted leading-relaxed">
              {chairman.fullMessage[0]}
            </p>
            <div className="mt-6 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-navy">{chairman.name}</h3>
                <p className="text-sm text-emerald font-medium">{chairman.designation}</p>
                <p className="text-xs text-ink-muted">{chairman.qualification}</p>
              </div>
              <Button to="/chairman-message" variant="outline">
                Read More
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-4 order-1 lg:order-2">
            <div className="rounded-2xl overflow-hidden shadow-card aspect-[4/5] border border-line">
              <img
                src={chairman.image}
                alt={chairman.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

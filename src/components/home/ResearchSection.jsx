import { Microscope, ArrowRight } from 'lucide-react';
import { researchHighlights } from '../../data/facilities';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function ResearchSection() {
  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Research & Development"
              title="Advancing Scientific Inquiry & Pharmaceutical Innovation"
              subtitle="Faculty and students actively pursue formulation development, phytochemical standardization, analytical method validation, and pharmacovigilance studies."
            />

            <div className="mt-8 grid grid-cols-2 gap-4">
              {researchHighlights.metrics.map((m) => (
                <div key={m.label} className="bg-white rounded-xl border border-line p-4">
                  <div className="text-2xl font-extrabold text-navy font-heading">{m.value}</div>
                  <div className="text-xs text-ink-muted mt-1">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button to="/research" variant="primary">
                Explore Research & Publications
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {researchHighlights.thrustAreas.map((area) => (
              <div
                key={area.title}
                className="bg-white rounded-xl border border-line p-5 flex items-start gap-4 shadow-sm hover:border-emerald/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald flex items-center justify-center shrink-0">
                  <Microscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy">{area.title}</h3>
                  <p className="text-sm text-ink-muted mt-1">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

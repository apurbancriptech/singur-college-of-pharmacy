import { Award, ArrowRight } from 'lucide-react';
import { scholarshipData } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function ScholarshipSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Financial Assistance"
            title="Scholarships & Education Loan Guidance"
            subtitle="Supporting deserving and meritorious students through state, central, and institutional financial aid facilitation."
          />
          <Button to="/scholarship" variant="outline" className="shrink-0">
            Scholarship Details
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {scholarshipData.slice(0, 3).map((sch) => (
            <div
              key={sch.title}
              className="rounded-2xl border border-line bg-surface p-6 hover:bg-white hover:shadow-card transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-dark flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                {sch.provider}
              </span>
              <h3 className="text-lg font-bold text-navy mt-1">{sch.title}</h3>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">{sch.eligibility}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { Shield, ArrowRight } from 'lucide-react';
import { committeesData } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';

export default function CommitteesSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Campus Governance"
            title="Institutional & Statutory Committees"
            subtitle="Dedicated cells ensuring student safety, grievance redressal, equal opportunity, and academic quality assurance."
          />
          <Link
            to="/committees"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-navy shrink-0"
          >
            View All Committees
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {committeesData.map((com) => (
            <Link
              key={com.name}
              to="/committees"
              className="group rounded-xl border border-line bg-surface p-5 hover:bg-white hover:border-emerald/40 hover:shadow-card transition-all flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0 group-hover:bg-emerald group-hover:text-white transition-colors">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy group-hover:text-emerald transition-colors">
                  {com.name}
                </h3>
                <p className="text-xs text-ink-muted mt-1">{com.purpose}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ShieldCheck, FileText, ArrowRight } from 'lucide-react';
import { accreditations } from '../../data/institution';
import Button from '../common/Button';

export default function AccreditationSection() {
  return (
    <section className="py-14 bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald">
              Regulatory Framework & Affiliations
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">
              Statutory Bodies & Academic Governance
            </h2>
            <p className="text-sm text-ink-muted mt-1.5 max-w-2xl">
              Official approval letters, affiliation orders, and intake notifications are maintained in our Mandatory Disclosure portal for transparent verification.
            </p>
          </div>
          <Button to="/mandatory-disclosure" variant="outline" size="md" className="shrink-0">
            <FileText className="w-4 h-4" />
            View Regulatory Documents
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {accreditations.map((acc) => (
            <div
              key={acc.id}
              className="bg-white rounded-xl border border-line p-5 flex flex-col justify-between shadow-sm hover:shadow-card transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-md bg-navy-50 text-navy font-heading font-bold text-xs tracking-wider">
                  {acc.code}
                </span>
                <ShieldCheck className="w-5 h-5 text-emerald" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy">{acc.title}</h3>
                <p className="text-xs text-ink-muted mt-1">{acc.subtitle}</p>
              </div>
              <span className="mt-3 inline-block text-[11px] font-medium text-emerald bg-emerald-50 px-2.5 py-1 rounded-full w-fit">
                {acc.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

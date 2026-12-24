import { FileCheck2, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function DisclosureSection() {
  const { disclosures: mandatoryDisclosures } = useSiteData();
  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Transparency & Compliance"
            title="Mandatory Regulatory Disclosure"
            subtitle="Centralized access to PCI approvals, university affiliation, faculty list, approved intake, and fee structure."
          />
          <Button to="/mandatory-disclosure" variant="primary" className="shrink-0">
            Open Disclosure Portal
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mandatoryDisclosures.map((doc) => (
            <div
              key={doc.title}
              className="bg-white rounded-xl border border-line p-5 flex items-start gap-3.5 shadow-sm"
            >
              <FileCheck2 className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                  {doc.category} • {doc.session}
                </span>
                <h3 className="text-sm font-bold text-navy mt-1">{doc.title}</h3>
                <p className="text-xs font-medium text-emerald mt-2">{doc.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { FileCheck2, AlertCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { mandatoryDisclosures } from '../data/testimonials';

export default function MandatoryDisclosure() {
  const breadcrumbs = [{ label: 'Mandatory Disclosure', path: '/mandatory-disclosure' }];

  return (
    <>
      <SEO
        title="Mandatory Disclosure"
        description="PCI approval, university affiliation, faculty list, approved intake, and regulatory disclosure documents."
        path="/mandatory-disclosure"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Regulatory Compliance"
        title="Mandatory Disclosure"
        subtitle="Public repository for statutory approvals, affiliation orders, faculty records, and infrastructure compliance."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-8">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-gold-50 border border-gold/40 text-sm text-navy">
            <AlertCircle className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
            <p>
              <strong>Official Document Slots:</strong> Link verified PDF documents issued by the Pharmacy Council of India (PCI), affiliating university, and state authorities in <code className="font-mono text-xs">public/documents/</code> before production launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mandatoryDisclosures.map((doc) => (
              <div
                key={doc.title}
                className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-navy-50 text-navy">
                      {doc.category}
                    </span>
                    <FileCheck2 className="w-5 h-5 text-emerald" />
                  </div>
                  <h2 className="text-base font-bold text-navy">{doc.title}</h2>
                  <p className="text-xs text-ink-muted mt-1">{doc.session}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-line text-xs font-semibold text-emerald">
                  {doc.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

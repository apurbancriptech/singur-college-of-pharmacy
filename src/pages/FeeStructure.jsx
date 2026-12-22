import { AlertCircle } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { coursesData } from '../data/courses';

export default function FeeStructure() {
  const breadcrumbs = [
    { label: 'Admissions', path: '/admission' },
    { label: 'Fee Structure', path: '/fee-structure' },
  ];

  return (
    <>
      <SEO
        title="Fee Structure"
        description="Transparent program-wise fee structure for D.Pharm, B.Pharm, and M.Pharm at SIPS."
        path="/fee-structure"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Admissions & Finance"
        title="Fee Structure (Sample Placeholder)"
        subtitle="Indicative program-wise tuition and academic fee structure. Verify final approved fees with the Accounts & Admission Office."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-8">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-gold-50 border border-gold/40 text-sm text-navy">
            <AlertCircle className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
            <p>
              <strong>Verification Notice:</strong> The fee figures below are sample placeholders for layout demonstration. Official state-regulated / institutional fee notifications must be verified from the Mandatory Disclosure or Admission Cell.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-line shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead className="bg-navy text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="p-4">Program</th>
                  <th className="p-4">Duration</th>
                  <th className="p-4">Indicative Annual Tuition</th>
                  <th className="p-4">Caution Deposit (One-Time)</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-sm">
                {coursesData.map((c) => (
                  <tr key={c.id} className="hover:bg-surface">
                    <td className="p-4 font-bold text-navy">
                      {c.name} ({c.code})
                    </td>
                    <td className="p-4 text-ink-muted">{c.duration}</td>
                    <td className="p-4 font-semibold text-emerald">{c.feeSummary}</td>
                    <td className="p-4 text-ink-muted">₹5,000 (Refundable Sample)</td>
                    <td className="p-4">
                      <Button to="/admission" variant="outline" size="sm">
                        Apply
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button to="/scholarship" variant="secondary">
              Explore Scholarships & Student Credit Card
            </Button>
            <Button to="/contact" variant="outline">
              Contact Accounts Desk
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

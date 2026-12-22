import { Award, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { scholarshipData } from '../data/testimonials';

export default function Scholarship() {
  const breadcrumbs = [
    { label: 'Admissions', path: '/admission' },
    { label: 'Scholarships', path: '/scholarship' },
  ];

  return (
    <>
      <SEO
        title="Scholarships & Financial Assistance"
        description="Government scholarships (SVMCM, Oasis, Aikyashree, NSP) and WB Student Credit Card support at SIPS."
        path="/scholarship"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Student Support"
        title="Scholarships & Financial Assistance"
        subtitle="Guidance for West Bengal Government scholarships, central schemes, and education loan documentation."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scholarshipData.map((sch) => (
              <div
                key={sch.title}
                className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald mb-2">
                    <Award className="w-4 h-4" />
                    <span>{sch.provider}</span>
                  </div>
                  <h2 className="text-xl font-bold text-navy">{sch.title}</h2>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{sch.eligibility}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-line flex items-start gap-2 text-xs font-medium text-navy">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{sch.benefit}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-navy text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold">Need Bonafide or Fee Structure Letter for Education Loan?</h3>
              <p className="text-sm text-navy-100 mt-1">
                Visit our Student Welfare Desk on campus with your admission receipt for prompt verification.
              </p>
            </div>
            <Button to="/contact" variant="gold" className="shrink-0">
              Contact Scholarship Desk
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

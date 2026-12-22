import { Shield, Phone } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { committeesData } from '../data/testimonials';

export default function Committees() {
  const breadcrumbs = [{ label: 'Institutional Committees', path: '/committees' }];

  return (
    <>
      <SEO
        title="Institutional Committees"
        description="Statutory and welfare committees at Singur Institute of Pharmaceutical Sciences including Anti-Ragging, ICC, Grievance Redressal, and IQAC."
        path="/committees"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Campus Governance"
        title="Institutional & Statutory Committees"
        subtitle="Dedicated cells safeguarding student welfare, academic quality, and regulatory compliance."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-6">
          {committeesData.map((com) => (
            <div
              key={com.name}
              className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy flex items-center justify-center mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-navy">{com.name}</h2>
                <p className="text-xs font-semibold text-emerald mt-1">Chair / Convener: {com.chair}</p>
                <p className="text-sm text-ink-muted mt-3 leading-relaxed">{com.purpose}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-line flex items-center gap-2 text-xs font-medium text-navy">
                <Phone className="w-3.5 h-3.5 text-emerald" />
                <span>Helpline / Contact: {com.helpline}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

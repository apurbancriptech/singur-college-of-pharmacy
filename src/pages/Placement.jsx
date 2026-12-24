import { CheckCircle2, Building, FileDown } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { placementData } from '../data/testimonials';
import { useSiteData } from '../context/DataContext';

export default function Placement() {
  const { alumni: alumniProfiles } = useSiteData();
  const breadcrumbs = [{ label: 'Placement Cell', path: '/placement' }];

  return (
    <>
      <SEO
        title="Placement & Career Opportunities"
        description="Training & Placement Cell, career guidance, recruiter sectors, and alumni success stories at SIPS."
        path="/placement"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Career Readiness"
        title="Training & Placement Cell"
        subtitle="Guiding pharmacy graduates toward rewarding careers in manufacturing, QA/QC, R&D, pharmacovigilance, and clinical care."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-bold text-navy">Placement Cell Highlights</h2>
            <ul className="space-y-3">
              {placementData.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-lg font-bold text-navy pt-2">Target Recruiter Sectors</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {placementData.illustrativeRecruiterCategories.map((cat) => (
                <div
                  key={cat}
                  className="p-3.5 rounded-xl border border-line bg-surface flex items-start gap-2.5 text-xs font-medium text-navy"
                >
                  <Building className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{cat}</span>
                </div>
              ))}
            </div>

            <Button to="/downloads" variant="primary">
              <FileDown className="w-4 h-4" />
              Download Placement Brochure
            </Button>
          </div>

          <div className="lg:col-span-6 bg-surface rounded-2xl border border-line p-6">
            <h3 className="text-lg font-bold text-navy mb-1">
              Illustrative Career Sector Distribution
            </h3>
            <p className="text-xs text-ink-muted mb-5">{placementData.note}</p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={placementData.sectors} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" domain={[0, 40]} tick={{ fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" width={150} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(v) => [`${v}% (Sample)`, 'Share']} />
                  <Bar dataKey="share" fill="#0F766E" radius={[0, 6, 6, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}

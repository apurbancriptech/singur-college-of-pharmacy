import { CheckCircle2, FileDown, ArrowRight, Building } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { placementData } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function PlacementSection() {
  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Placement & Career Cell"
              title="Preparing Graduates for Pharmaceutical & Healthcare Careers"
              subtitle="Our Training & Placement Cell equips students with technical interview readiness, GMP/GLP awareness, and industry connections."
            />

            <ul className="mt-6 space-y-3">
              {placementData.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {placementData.illustrativeRecruiterCategories.slice(0, 4).map((cat) => (
                <div
                  key={cat}
                  className="bg-white rounded-xl border border-line p-3.5 flex items-start gap-2.5 text-xs font-medium text-navy"
                >
                  <Building className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{cat}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/placement" variant="primary">
                Explore Placement Cell
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/downloads" variant="outline">
                <FileDown className="w-4 h-4" />
                Placement Brochure
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-card">
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3 className="text-lg font-bold text-navy">
                Illustrative Career Pathway Distribution
              </h3>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-gold-50 text-gold-dark">
                Sample Framework
              </span>
            </div>
            <p className="text-xs text-ink-muted mb-6">{placementData.note}</p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={placementData.sectors}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" domain={[0, 40]} tick={{ fontSize: 12, fill: '#64748B' }} />
                  <YAxis
                    dataKey="name"
                    type="category"
                    width={150}
                    tick={{ fontSize: 11, fill: '#172B4D' }}
                  />
                  <Tooltip
                    formatter={(val) => [`${val}% (Sample)`, 'Share']}
                    contentStyle={{
                      borderRadius: '10px',
                      borderColor: '#E2E8F0',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="share" fill="#0F766E" radius={[0, 6, 6, 0]} barSize={22} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

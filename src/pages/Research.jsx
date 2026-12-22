import { Microscope, Award, BookOpen } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { researchHighlights } from '../data/facilities';

export default function Research() {
  const breadcrumbs = [{ label: 'Research & Development', path: '/research' }];

  return (
    <>
      <SEO
        title="Research & Development"
        description="Discover pharmaceutical research thrust areas, publications, student projects, and conferences at SIPS."
        path="/research"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Innovation"
        title="Research & Development"
        subtitle="Fostering scientific inquiry across novel drug delivery, phytochemistry, analytical validation, and clinical pharmacy."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {researchHighlights.metrics.map((m) => (
              <div key={m.label} className="rounded-2xl bg-navy text-white p-6 text-center">
                <div className="text-3xl font-extrabold text-gold font-heading">{m.value}</div>
                <div className="text-xs text-navy-100 mt-1.5">{m.label}</div>
              </div>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Core Research Thrust Areas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {researchHighlights.thrustAreas.map((area) => (
                <div
                  key={area.title}
                  className="rounded-2xl border border-line bg-surface p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald flex items-center justify-center shrink-0">
                    <Microscope className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{area.title}</h3>
                    <p className="text-sm text-ink-muted mt-1.5 leading-relaxed">{area.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line p-6 bg-surface">
              <BookOpen className="w-6 h-6 text-emerald mb-3" />
              <h3 className="text-lg font-bold text-navy">Student Research & Dissertations</h3>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                Final-year B.Pharm and M.Pharm students undertake guided experimental projects culminating in thesis defense and scientific poster presentations.
              </p>
            </div>
            <div className="rounded-2xl border border-line p-6 bg-surface">
              <Award className="w-6 h-6 text-gold-dark mb-3" />
              <h3 className="text-lg font-bold text-navy">Conferences, Seminars & IPR</h3>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                Regular national seminars, faculty development programs, and intellectual property workshops encourage translational innovation.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

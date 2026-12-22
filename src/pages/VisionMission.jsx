import { Target, Compass, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { aboutContent } from '../data/institution';

export default function VisionMission() {
  const breadcrumbs = [
    { label: 'About Us', path: '/about' },
    { label: 'Vision & Mission', path: '/vision-mission' },
  ];

  return (
    <>
      <SEO
        title="Vision & Mission"
        description="Explore the vision, mission, core values, and strategic objectives of Singur Institute of Pharmaceutical Sciences."
        path="/vision-mission"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Purpose & Direction"
        title="Vision, Mission & Core Values"
        subtitle="Guiding principles that shape our academic rigor, research culture, and commitment to community health."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-navy text-white p-8 sm:p-10">
              <div className="w-12 h-12 rounded-xl bg-gold/20 text-gold flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Institutional Vision</h2>
              <p className="text-navy-100 leading-relaxed text-base">{aboutContent.vision}</p>
            </div>

            <div className="rounded-2xl bg-surface border border-line p-8 sm:p-10">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-4">Institutional Mission</h2>
              <ul className="space-y-3">
                {aboutContent.mission.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Core Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {aboutContent.coreValues.map((val) => (
                <div key={val.title} className="rounded-xl border border-line bg-surface p-6">
                  <h3 className="text-base font-bold text-navy">{val.title}</h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

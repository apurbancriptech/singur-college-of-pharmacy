import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { studentLifeItems } from '../data/facilities';

export default function StudentLifePage() {
  const breadcrumbs = [{ label: 'Student Life', path: '/student-life' }];

  return (
    <>
      <SEO
        title="Student Life"
        description="Explore cultural events, NSS health camps, sports, and student clubs at Singur Institute of Pharmaceutical Sciences."
        path="/student-life"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Campus Culture"
        title="Student Life & Extracurriculars"
        subtitle="Holistic development through scientific clubs, community outreach, cultural fests, and sports."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-8">
          {studentLifeItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-line bg-surface overflow-hidden shadow-sm"
            >
              <div className="h-60 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 bg-white">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                  {item.category}
                </span>
                <h2 className="text-xl font-bold text-navy mt-1">{item.title}</h2>
                <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

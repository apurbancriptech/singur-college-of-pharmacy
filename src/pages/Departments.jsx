import { FlaskConical, User } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { departmentsData } from '../data/departments';

export default function Departments() {
  const breadcrumbs = [{ label: 'Departments', path: '/departments' }];

  return (
    <>
      <SEO
        title="Academic Departments"
        description="Explore the six specialized pharmacy departments at Singur Institute of Pharmaceutical Sciences."
        path="/departments"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Academics"
        title="Academic Departments"
        subtitle="Specialized teaching and research divisions equipped with modern instruments and dedicated faculty."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-8">
          {departmentsData.map((dept) => (
            <div
              key={dept.id}
              className="rounded-2xl border border-line bg-surface overflow-hidden flex flex-col shadow-sm"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={dept.image}
                  alt={dept.alt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h2 className="text-xl font-bold text-navy">{dept.name}</h2>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{dept.shortDesc}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald">
                    <User className="w-4 h-4" />
                    <span>Head of Department: {dept.head}</span>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-line">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy block mb-2">
                    Departmental Laboratories
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {dept.labs.map((lab) => (
                      <span
                        key={lab}
                        className="inline-flex items-center gap-1.5 text-xs bg-surface border border-line px-2.5 py-1 rounded-md text-ink-muted"
                      >
                        <FlaskConical className="w-3.5 h-3.5 text-emerald" />
                        {lab}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

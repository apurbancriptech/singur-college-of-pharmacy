import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { trainingActivities } from '../data/facilities';

export default function TrainingInternship() {
  const breadcrumbs = [{ label: 'Training & Internship', path: '/training-internship' }];

  return (
    <>
      <SEO
        title="Training & Internship"
        description="Industrial visits, 500-hour hospital training, MoUs, and workshops at Singur Institute of Pharmaceutical Sciences."
        path="/training-internship"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Industry & Clinical Exposure"
        title="Training, Internship & Collaborations"
        subtitle="Hands-on industrial and hospital postings preparing students for real-world pharmaceutical practice."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-12">
          {trainingActivities.map((item, idx) => (
            <div
              key={item.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-line pb-10 last:border-none last:pb-0"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-2xl border border-line shadow-card w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                  Module 0{idx + 1}
                </span>
                <h2 className="text-2xl font-bold text-navy mt-2">{item.title}</h2>
                <p className="text-base text-ink-muted mt-3 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { facilitiesData } from '../data/facilities';

const cats = ['All', 'Academic', 'Research', 'Campus'];

export default function Infrastructure() {
  const [filter, setFilter] = useState('All');
  const breadcrumbs = [{ label: 'Infrastructure & Facilities', path: '/infrastructure' }];

  const items =
    filter === 'All' ? facilitiesData : facilitiesData.filter((f) => f.category === filter);

  return (
    <>
      <SEO
        title="Infrastructure & Facilities"
        description="Explore laboratories, central instrumentation, library, smart classrooms, hostel, and campus facilities at SIPS."
        path="/infrastructure"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Campus"
        title="Infrastructure & Facilities"
        subtitle="Well-equipped laboratories, digital library, smart classrooms, and residential amenities designed for holistic learning."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2 mb-8">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                  filter === c
                    ? 'bg-navy text-white'
                    : 'bg-surface text-ink-muted border border-line hover:text-navy'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((fac) => (
              <div
                key={fac.id}
                className="rounded-2xl border border-line bg-surface overflow-hidden hover:bg-white hover:shadow-card-hover transition-all"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={fac.image}
                    alt={fac.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                    {fac.category}
                  </span>
                  <h2 className="text-lg font-bold text-navy mt-1">{fac.title}</h2>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{fac.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import ModernFAQSection from '../components/common/ModernFAQSection';
import { facilitiesData } from '../data/facilities';

const cats = ['All', 'Academic', 'Research', 'Campus'];

const infrastructureFaqs = [
  {
    id: 'inf-faq-1',
    category: 'Laboratories',
    question: 'What analytical and formulation instruments are available in the SIPS laboratories?',
    answer:
      'Our laboratories and Central Instrumentation Room house rotary tablet compression machines, dissolution test apparatus, friability testers, UV-Vis spectrophotometers, HPLC systems, FTIR, stability chambers, and laminar airflow units.',
  },
  {
    id: 'inf-faq-2',
    category: 'Library',
    question: 'Does the library provide pharmacopoeia references and digital journal access?',
    answer:
      'Yes. The Central Library holds over 6,500+ reference books, latest editions of Indian Pharmacopoeia (IP) and British Pharmacopoeia (BP), print journals, and DELNET/e-journal access for students and faculty.',
  },
  {
    id: 'inf-faq-3',
    category: 'Hostel',
    question: 'Are separate hostel facilities available for boys and girls?',
    answer:
      'Yes, we provide separate supervised residential hostels for boys and girls with hygienic dining, Wi-Fi connectivity, dedicated study areas, and 24/7 campus security.',
  },
  {
    id: 'inf-faq-4',
    category: 'Transport',
    question: 'How is the Singur campus connected by college transport and public transit?',
    answer:
      'Located along NH-19 (Durgapur Expressway), the campus is easily accessible via Singur railway station and operates dedicated college bus routes connecting Serampore, Chinsurah, and Howrah corridors.',
  },
  {
    id: 'inf-faq-5',
    category: 'Safety',
    question: 'What laboratory safety and campus security measures are in place?',
    answer:
      'All chemistry and pharmaceutics labs are equipped with fume hoods, eyewash stations, fire extinguishers, first-aid kits, and strict SOP supervision, complemented by CCTV-monitored campus entry.',
  },
];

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

      <ModernFAQSection
        faqs={infrastructureFaqs}
        eyebrow="Campus & Facilities FAQs"
        title="Questions About Our Laboratories & Campus Amenities"
        subtitle="Details on analytical instrumentation, library resources, hostel accommodation, transport routes, and lab safety."
        bgClass="bg-surface"
      />
    </>
  );
}

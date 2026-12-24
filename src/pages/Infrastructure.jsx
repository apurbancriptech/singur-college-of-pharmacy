import { useState, useMemo } from 'react';
import { Search, Maximize2, X, Building2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import ModernFAQSection from '../components/common/ModernFAQSection';
import { useSiteData } from '../context/DataContext';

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
  const { facilities: facilitiesData, facilityCategories: managedCats } = useSiteData();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedFacility, setSelectedFacility] = useState(null);

  const breadcrumbs = [{ label: 'Infrastructure & Facilities', path: '/infrastructure' }];

  const categories = useMemo(() => {
    const base = (managedCats || []).map((c) => c.name);
    const dynamic = facilitiesData.map((f) => f.category).filter(Boolean);
    return ['All', ...new Set([...base, ...dynamic])];
  }, [managedCats, facilitiesData]);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    return facilitiesData.filter((f) => {
      const matchCat = filter === 'All' || f.category === filter;
      const matchQ =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [facilitiesData, filter, search]);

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
        <div className="container-custom space-y-8">
          {/* Filter & Search Bar */}
          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    filter === c
                      ? 'bg-navy text-white'
                      : 'bg-white text-ink-muted border border-line hover:text-navy'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search labs, library, hostel..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald" />
              Showing <strong className="text-navy">{items.length}</strong> campus facilit
              {items.length === 1 ? 'y' : 'ies'}
            </span>
          </div>

          {items.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              No facilities match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((fac) => (
                <div
                  key={fac.id}
                  onClick={() => setSelectedFacility(fac)}
                  className="group cursor-pointer rounded-2xl border border-line bg-surface overflow-hidden hover:bg-white hover:shadow-card-hover transition-all flex flex-col"
                >
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={fac.image}
                      alt={fac.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-navy text-[11px] font-bold">
                      {fac.category}
                    </span>
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy-dark/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-6 flex-1">
                    <h2 className="text-lg font-bold text-navy group-hover:text-emerald transition-colors">
                      {fac.title}
                    </h2>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">{fac.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Facility Preview Modal */}
      {selectedFacility && (
        <div
          className="fixed inset-0 z-[90] bg-navy-dark/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedFacility(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl border border-line"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80">
              <img
                src={selectedFacility.image}
                alt={selectedFacility.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedFacility(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-emerald text-white text-xs font-bold">
                {selectedFacility.category}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-navy">{selectedFacility.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {selectedFacility.description}
              </p>
            </div>
          </div>
        </div>
      )}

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

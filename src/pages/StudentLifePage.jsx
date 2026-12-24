import { useState, useMemo } from 'react';
import { Search, Maximize2, X, Sparkles } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';

export default function StudentLifePage() {
  const { studentLife: studentLifeItems } = useSiteData();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const breadcrumbs = [{ label: 'Student Life', path: '/student-life' }];

  const categories = useMemo(() => {
    const dynamic = studentLifeItems.map((item) => item.category).filter(Boolean);
    return ['All', ...new Set(dynamic)];
  }, [studentLifeItems]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return studentLifeItems.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [studentLifeItems, category, search]);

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
        <div className="container-custom space-y-8">
          {/* Filter & Search Bar */}
          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                    category === cat
                      ? 'bg-navy text-white'
                      : 'bg-white text-ink-muted border border-line hover:text-navy'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search clubs, sports, NSS, events..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald" />
              Showing <strong className="text-navy">{filtered.length}</strong> campus activit
              {filtered.length === 1 ? 'y' : 'ies'}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              No student life activities match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((item) => (
                <div
                  key={item.id || item.title}
                  onClick={() => setSelectedItem(item)}
                  className="group cursor-pointer rounded-2xl border border-line bg-surface overflow-hidden shadow-sm hover:bg-white hover:shadow-card-hover transition-all flex flex-col"
                >
                  <div className="h-60 overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-navy text-[11px] font-bold">
                      {item.category}
                    </span>
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-navy-dark/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="p-6 bg-white flex-1">
                    <h2 className="text-xl font-bold text-navy group-hover:text-emerald transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Activity Preview Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[90] bg-navy-dark/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl border border-line"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-emerald text-white text-xs font-bold">
                {selectedItem.category}
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-bold text-navy">{selectedItem.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

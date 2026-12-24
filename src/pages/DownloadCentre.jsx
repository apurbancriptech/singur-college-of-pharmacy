import { useState, useMemo } from 'react';
import { FileDown, FileText, Search, ExternalLink, FolderOpen } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { useToast } from '../components/common/ToastContext';

export default function DownloadCentre() {
  const { downloads: downloadsData } = useSiteData();
  const { addToast } = useToast();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const breadcrumbs = [{ label: 'Download Centre', path: '/downloads' }];

  const categories = useMemo(() => {
    const dynamic = downloadsData.map((d) => d.category).filter(Boolean);
    return ['All', ...new Set(dynamic)];
  }, [downloadsData]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return downloadsData.filter((dl) => {
      const matchCat = category === 'All' || dl.category === category;
      const matchQ =
        !q ||
        dl.title.toLowerCase().includes(q) ||
        (dl.description || '').toLowerCase().includes(q) ||
        dl.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [downloadsData, category, search]);

  const handleDownload = (dl) => {
    if (dl.fileUrl) {
      window.open(dl.fileUrl, '_blank', 'noopener,noreferrer');
    } else {
      addToast(`Preparing sample document: ${dl.title}`, 'info');
    }
  };

  return (
    <>
      <SEO
        title="Download Centre"
        description="Download SIPS prospectus, admission forms, academic calendar, PCI syllabus, and placement brochure."
        path="/downloads"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Student & Admission Resources"
        title="Download Centre"
        subtitle="Access official institutional prospectus, academic calendars, application forms, and student handbooks."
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
                placeholder="Search forms, syllabus, brochures..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <FolderOpen className="w-4 h-4 text-emerald" />
              Showing <strong className="text-navy">{filtered.length}</strong> document
              {filtered.length === 1 ? '' : 's'}
            </span>
          </div>

          {/* Modern Resource Cards Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              No downloadable documents match your current search or category filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filtered.map((dl) => (
                <div
                  key={dl.id}
                  className="group rounded-2xl border border-line bg-surface p-6 hover:bg-white hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-navy-50 text-navy flex items-center justify-center shrink-0 group-hover:bg-emerald group-hover:text-white transition-colors">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                          {dl.category}
                        </span>
                        <span className="text-[11px] font-medium text-ink-muted">
                          PDF • {dl.size}
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-bold text-navy group-hover:text-emerald transition-colors">
                        {dl.title}
                      </h2>
                      {dl.description && (
                        <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                          {dl.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
                    <span className="text-[11px] text-ink-muted">
                      {dl.fileUrl ? 'Official Document Ready' : 'Sample Document Slot'}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDownload(dl)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-emerald transition-colors shrink-0"
                    >
                      {dl.fileUrl ? (
                        <>
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open / Download
                        </>
                      ) : (
                        <>
                          <FileDown className="w-3.5 h-3.5" />
                          Download
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

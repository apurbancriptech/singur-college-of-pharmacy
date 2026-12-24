import { useState, useMemo } from 'react';
import { FileCheck2, Search, ExternalLink, FileDown, ShieldCheck } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { useToast } from '../components/common/ToastContext';

export default function MandatoryDisclosure() {
  const { disclosures: mandatoryDisclosures } = useSiteData();
  const { addToast } = useToast();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  const breadcrumbs = [{ label: 'Mandatory Disclosure', path: '/mandatory-disclosure' }];

  const categories = useMemo(() => {
    const dynamic = mandatoryDisclosures.map((d) => d.category).filter(Boolean);
    return ['All', ...new Set(dynamic)];
  }, [mandatoryDisclosures]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mandatoryDisclosures.filter((doc) => {
      const matchCat = category === 'All' || doc.category === category;
      const matchQ =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        (doc.description || '').toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        (doc.status || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [mandatoryDisclosures, category, search]);

  const handleOpenDoc = (doc) => {
    if (doc.documentUrl) {
      window.open(doc.documentUrl, '_blank', 'noopener,noreferrer');
    } else {
      addToast(`Document slot ready: ${doc.title}. Upload the official PDF in Admin Panel.`, 'info');
    }
  };

  return (
    <>
      <SEO
        title="Mandatory Disclosure"
        description="PCI approval, university affiliation, faculty list, approved intake, and regulatory disclosure documents."
        path="/mandatory-disclosure"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Regulatory Compliance"
        title="Mandatory Disclosure"
        subtitle="Public repository for statutory approvals, affiliation orders, faculty records, and infrastructure compliance."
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
                placeholder="Search approvals, PCI, affiliation..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald" />
              Showing <strong className="text-navy">{filtered.length}</strong> regulatory
              disclosure{filtered.length === 1 ? '' : 's'}
            </span>
          </div>

          {/* Disclosure Cards Grid */}
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              No regulatory disclosures match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((doc) => (
                <div
                  key={doc.id || doc.title}
                  className="group rounded-2xl border border-line bg-surface p-6 hover:bg-white hover:shadow-card-hover transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-navy-50 text-navy">
                        {doc.category}
                      </span>
                      <FileCheck2 className="w-5 h-5 text-emerald shrink-0" />
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-navy group-hover:text-emerald transition-colors">
                      {doc.title}
                    </h2>
                    <p className="text-xs text-ink-muted mt-1">Session: {doc.session}</p>
                    {doc.description && (
                      <p className="text-xs text-ink-muted mt-2.5 leading-relaxed">
                        {doc.description}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-emerald truncate">
                      {doc.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenDoc(doc)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-emerald transition-colors shrink-0"
                    >
                      {doc.documentUrl ? (
                        <>
                          <ExternalLink className="w-3.5 h-3.5" />
                          View PDF
                        </>
                      ) : (
                        <>
                          <FileDown className="w-3.5 h-3.5" />
                          Document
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

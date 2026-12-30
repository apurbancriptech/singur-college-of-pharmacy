import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  FileDown,
  FileCheck2,
  Building2,
  Sparkles,
  Tag,
  CheckCircle2,
  Paperclip,
  ExternalLink,
  Calendar,
  Settings2,
  LayoutGrid,
  List,
  RotateCcw,
  ArrowUpDown,
  FolderOpen,
  ShieldCheck,
} from 'lucide-react';

export default function ResourcesCampusManagerView({
  sectionKey, // 'downloads' | 'disclosures' | 'facilities' | 'student-life'
  items = [],
  facilityCategories = [],
  onManageCategories,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sessionFilter, setSessionFilter] = useState('All');
  const [fileFilter, setFileFilter] = useState('All'); // 'All' | 'attached' | 'missing'
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('cards');

  const isDownloads = sectionKey === 'downloads';
  const isDisclosures = sectionKey === 'disclosures';
  const isFacilities = sectionKey === 'facilities';
  const isStudentLife = sectionKey === 'student-life';

  const categories = useMemo(() => {
    if (isFacilities) return facilityCategories;
    return Array.from(new Set(items.map((it) => it.category).filter(Boolean)));
  }, [items, isFacilities, facilityCategories]);

  const statuses = useMemo(() => {
    if (!isDisclosures) return [];
    return Array.from(new Set(items.map((it) => it.status).filter(Boolean)));
  }, [items, isDisclosures]);

  const sessions = useMemo(() => {
    if (!isDisclosures) return [];
    return Array.from(new Set(items.map((it) => it.session).filter(Boolean)));
  }, [items, isDisclosures]);

  const stats = useMemo(() => {
    if (isDownloads) {
      const withFile = items.filter((it) => Boolean(it.fileUrl)).length;
      const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
      const admAcad = items.filter((it) => /admission|academic/i.test(it.category || '')).length;
      return [
        { label: 'Total Downloads', value: items.length, icon: FileDown, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'With File Attached', value: withFile, icon: Paperclip, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Categories', value: catCount, icon: Tag, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Admissions & Academic', value: admAcad, icon: FolderOpen, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    if (isDisclosures) {
      const verified = items.filter((it) => /verified|approved|active/i.test(it.status || '')).length;
      const withDoc = items.filter((it) => Boolean(it.documentUrl)).length;
      const sessionCount = new Set(items.map((it) => it.session).filter(Boolean)).size;
      return [
        { label: 'Total Disclosures', value: items.length, icon: FileCheck2, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Verified Documents', value: verified, icon: ShieldCheck, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'With Document Link', value: withDoc, icon: Paperclip, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Academic Sessions', value: sessionCount, icon: Calendar, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    if (isFacilities) {
      const catCount = categories.length;
      const acadLabs = items.filter((it) => /academic|lab|library|research/i.test(it.category || '')).length;
      const campusHostel = items.filter((it) => /campus|hostel|student|sport|transport/i.test(it.category || '')).length;
      return [
        { label: 'Total Facilities', value: items.length, icon: Building2, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Categories', value: catCount, icon: Tag, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Academic & Labs', value: acadLabs, icon: CheckCircle2, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Campus & Amenities', value: campusHostel, icon: FolderOpen, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    // student-life
    const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
    const cultural = items.filter((it) => /cultural|annual|fest/i.test(it.category || '')).length;
    const clubsSports = items.filter((it) => /club|sport|nss|communit/i.test(it.category || '')).length;
    return [
      { label: 'Total Highlights', value: items.length, icon: Sparkles, tone: 'bg-navy-50 text-navy border-t-navy' },
      { label: 'Categories', value: catCount, icon: Tag, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
      { label: 'Cultural & Events', value: cultural, icon: FolderOpen, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
      { label: 'Clubs & Sports', value: clubsSports, icon: CheckCircle2, tone: 'bg-slate-100 text-navy border-t-navy-light' },
    ];
  }, [items, isDownloads, isDisclosures, isFacilities, categories.length]);

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'All' ||
    statusFilter !== 'All' ||
    sessionFilter !== 'All' ||
    fileFilter !== 'All';

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setStatusFilter('All');
    setSessionFilter('All');
    setFileFilter('All');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = items.filter((it) => {
      if (categoryFilter !== 'All' && it.category !== categoryFilter) return false;

      if (isDisclosures) {
        if (statusFilter !== 'All' && it.status !== statusFilter) return false;
        if (sessionFilter !== 'All' && it.session !== sessionFilter) return false;
      }

      if (isDownloads || isDisclosures) {
        const link = isDownloads ? it.fileUrl : it.documentUrl;
        if (fileFilter === 'attached' && !link) return false;
        if (fileFilter === 'missing' && link) return false;
      }

      if (q) {
        const hay = [it.title, it.category, it.description, it.session, it.status, it.size]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'title') {
        return (a.title || '').localeCompare(b.title || '');
      }
      const da = new Date(a.created_at || 0).getTime();
      const db = new Date(b.created_at || 0).getTime();
      return sortBy === 'oldest' ? da - db : db - da;
    });
  }, [
    items,
    search,
    categoryFilter,
    statusFilter,
    sessionFilter,
    fileFilter,
    sortBy,
    isDownloads,
    isDisclosures,
  ]);

  const addLabel = isDownloads
    ? 'Add Download'
    : isDisclosures
    ? 'Add Disclosure'
    : isFacilities
    ? 'Add Facility'
    : 'Add Highlight';

  return (
    <div className="space-y-6">
      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.label}
              className={`bg-white rounded-2xl border border-line border-t-4 ${
                st.tone.split(' ').find((c) => c.startsWith('border-t-')) || 'border-t-navy'
              } p-4 shadow-sm flex items-center justify-between gap-3`}
            >
              <div>
                <span className="block text-xs font-semibold text-ink-muted">{st.label}</span>
                <span className="block text-2xl font-extrabold font-heading text-navy mt-1">
                  {st.value}
                </span>
              </div>
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${st.tone
                  .split(' ')
                  .filter((c) => !c.startsWith('border-t-'))
                  .join(' ')}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Single-Line Filter & Action Toolbar */}
      <div className="bg-white rounded-2xl border border-line p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
          {/* Search + Dropdown Filters in one line */}
          <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 flex-1 min-w-0">
            <div className="relative flex-1 min-w-[190px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isDownloads
                    ? 'Search file title, category, size...'
                    : isDisclosures
                    ? 'Search document, session, status...'
                    : isFacilities
                    ? 'Search facility name or category...'
                    : 'Search campus highlight or category...'
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {isDisclosures && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
                >
                  <option value="All">All Statuses</option>
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <select
                  value={sessionFilter}
                  onChange={(e) => setSessionFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
                >
                  <option value="All">All Sessions</option>
                  {sessions.map((ses) => (
                    <option key={ses} value={ses}>
                      {ses}
                    </option>
                  ))}
                </select>
              </>
            )}

            {(isDownloads || isDisclosures) && (
              <select
                value={fileFilter}
                onChange={(e) => setFileFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
              >
                <option value="All">All Attachments</option>
                <option value="attached">With File Link</option>
                <option value="missing">No File Link</option>
              </select>
            )}
          </div>

          {/* Sort, View Toggle, Manage Categories, Reset, Add */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </div>

            <div className="inline-flex rounded-xl border border-line bg-surface p-0.5">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                title="Card View"
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'cards' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                title="Table View"
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'table' ? 'bg-navy text-white shadow-sm' : 'text-ink-muted hover:text-navy'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {isFacilities && onManageCategories && (
              <button
                type="button"
                onClick={onManageCategories}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-white text-navy text-xs font-semibold hover:border-emerald hover:text-emerald transition-colors"
              >
                <Settings2 className="w-4 h-4" />
                Manage Categories
              </button>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={onAdd}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark transition-colors shadow-sm"
            >
              <Plus className="w-4 h-4" />
              {addLabel}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing <strong className="text-navy">{filtered.length}</strong> of{' '}
            <strong className="text-navy">{items.length}</strong> records
          </span>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-line p-12 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center mx-auto text-ink-muted mb-3">
            {isDownloads ? (
              <FileDown className="w-6 h-6" />
            ) : isDisclosures ? (
              <FileCheck2 className="w-6 h-6" />
            ) : isFacilities ? (
              <Building2 className="w-6 h-6" />
            ) : (
              <Sparkles className="w-6 h-6" />
            )}
          </div>
          <h3 className="text-base font-bold text-navy">No matching records found</h3>
          <p className="text-xs text-ink-muted mt-1 max-w-sm mx-auto">
            Try adjusting your search or filter selections, or add a new record.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear All Filters
            </button>
          )}
        </div>
      ) : viewMode === 'cards' ? (
        <>
          {/* DOWNLOADS & DISCLOSURES DOCUMENT CARDS */}
          {(isDownloads || isDisclosures) && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => {
                const fileLink = isDownloads ? item.fileUrl : item.documentUrl;
                return (
                  <div
                    key={item.id}
                    className="group bg-white rounded-2xl border border-line p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-navy-50 text-navy flex items-center justify-center shrink-0">
                            {isDownloads ? (
                              <FileDown className="w-5 h-5" />
                            ) : (
                              <FileCheck2 className="w-5 h-5" />
                            )}
                          </div>
                          <div>
                            <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                              {item.category}
                            </span>
                            {isDisclosures && item.session && (
                              <span className="ml-1.5 inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface border border-line text-navy">
                                {item.session}
                              </span>
                            )}
                          </div>
                        </div>

                        {isDownloads ? (
                          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-surface border border-line text-ink-muted shrink-0">
                            {item.size || 'PDF'}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gold-50 text-gold-dark border border-gold/30 shrink-0">
                            {item.status || 'Verified'}
                          </span>
                        )}
                      </div>

                      <h4 className="font-bold text-navy text-base leading-snug line-clamp-2 group-hover:text-emerald transition-colors">
                        {item.title}
                      </h4>

                      {item.description && (
                        <p className="text-xs text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between gap-2">
                      {fileLink ? (
                        <a
                          href={fileLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald hover:underline truncate"
                        >
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                          {isDownloads ? 'Open / Download File' : 'View Document'}
                        </a>
                      ) : (
                        <span className="text-xs text-ink-muted">No file attached</span>
                      )}

                      <div className="inline-flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEdit(item)}
                          title="Edit"
                          className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50 transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          title="Delete"
                          className="p-2 rounded-lg border border-line text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* FACILITIES & STUDENT LIFE IMAGE CARDS */}
          {(isFacilities || isStudentLife) && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl border border-line overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-44 bg-surface overflow-hidden">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-ink-muted">
                          {isFacilities ? (
                            <Building2 className="w-8 h-8" />
                          ) : (
                            <Sparkles className="w-8 h-8" />
                          )}
                        </div>
                      )}
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/85 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h4 className="font-bold text-navy text-base leading-snug line-clamp-2 group-hover:text-emerald transition-colors">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-line bg-surface/40 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald">{item.category}</span>
                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit"
                        className="p-2 rounded-lg border border-line bg-white text-navy hover:bg-navy-50 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Delete"
                        className="p-2 rounded-lg border border-line bg-white text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">
                    {isDownloads ? 'Size & File' : isDisclosures ? 'Session & Status' : 'Description'}
                  </th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => {
                  const fileLink = isDownloads ? item.fileUrl : item.documentUrl;
                  return (
                    <tr key={item.id} className="hover:bg-surface/60">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {item.image && (
                            <img
                              src={item.image}
                              alt=""
                              className="w-11 h-11 rounded-lg object-cover border border-line shrink-0"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-bold text-navy line-clamp-1">{item.title}</p>
                            {item.description && (
                              <p className="text-xs text-ink-muted line-clamp-1">{item.description}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-ink-muted">
                        {isDownloads ? (
                          <div className="flex items-center gap-2">
                            <span className="font-mono">{item.size || 'PDF'}</span>
                            {fileLink && (
                              <a
                                href={fileLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-emerald font-semibold hover:underline"
                              >
                                Open
                              </a>
                            )}
                          </div>
                        ) : isDisclosures ? (
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-navy">{item.session}</span>
                            <span>• {item.status}</span>
                            {fileLink && (
                              <a
                                href={fileLink}
                                target="_blank"
                                rel="noreferrer"
                                className="text-emerald font-semibold hover:underline"
                              >
                                View
                              </a>
                            )}
                          </div>
                        ) : (
                          <span className="line-clamp-1 max-w-xs">{item.description || '—'}</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onEdit(item)}
                            title="Edit"
                            className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            title="Delete"
                            className="p-2 rounded-lg border border-line text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

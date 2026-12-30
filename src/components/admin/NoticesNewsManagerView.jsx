import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Calendar,
  MapPin,
  FileText,
  Sparkles,
  Newspaper,
  Bell,
  LayoutGrid,
  List,
  RotateCcw,
  ArrowUpDown,
  Paperclip,
  ExternalLink,
  Tag,
} from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const NOTICE_CAT_STYLES = {
  Admission: 'bg-emerald-50 text-emerald border-emerald/30',
  Examination: 'bg-gold-50 text-gold-dark border-gold/40',
  Academic: 'bg-navy-50 text-navy border-navy/20',
  General: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function NoticesNewsManagerView({
  sectionKey, // 'notices' | 'news-events'
  items = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const isNotices = sectionKey === 'notices';

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All'); // 'All' | 'news' | 'event'
  const [noticeBadgeFilter, setNoticeBadgeFilter] = useState('All'); // 'All' | 'new' | 'attached'
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest' | 'title'
  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'

  // Summary metrics
  const stats = useMemo(() => {
    if (isNotices) {
      const newCount = items.filter((it) => Boolean(it.isNew)).length;
      const attachedCount = items.filter((it) => Boolean(it.attachmentUrl)).length;
      const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
      return [
        {
          label: 'Total Notices',
          value: items.length,
          icon: Bell,
          tone: 'bg-navy-50 text-navy border-t-navy',
          onClick: () => {
            setCategoryFilter('All');
            setNoticeBadgeFilter('All');
          },
        },
        {
          label: 'New / Highlighted',
          value: newCount,
          icon: Sparkles,
          tone: 'bg-gold-50 text-gold-dark border-t-gold',
          onClick: () => setNoticeBadgeFilter((prev) => (prev === 'new' ? 'All' : 'new')),
        },
        {
          label: 'With Attachments',
          value: attachedCount,
          icon: Paperclip,
          tone: 'bg-emerald-50 text-emerald border-t-emerald',
          onClick: () => setNoticeBadgeFilter((prev) => (prev === 'attached' ? 'All' : 'attached')),
        },
        {
          label: 'Active Categories',
          value: catCount,
          icon: Tag,
          tone: 'bg-slate-100 text-navy border-t-navy-light',
          onClick: () => setCategoryFilter('All'),
        },
      ];
    }

    const newsCount = items.filter((it) => it.type === 'news').length;
    const eventCount = items.filter((it) => it.type === 'event').length;
    const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
    return [
      {
        label: 'Total Updates',
        value: items.length,
        icon: Newspaper,
        tone: 'bg-navy-50 text-navy border-t-navy',
        onClick: () => setTypeFilter('All'),
      },
      {
        label: 'News Articles',
        value: newsCount,
        icon: FileText,
        tone: 'bg-emerald-50 text-emerald border-t-emerald',
        onClick: () => setTypeFilter((prev) => (prev === 'news' ? 'All' : 'news')),
      },
      {
        label: 'Upcoming Events',
        value: eventCount,
        icon: Calendar,
        tone: 'bg-gold-50 text-gold-dark border-t-gold',
        onClick: () => setTypeFilter((prev) => (prev === 'event' ? 'All' : 'event')),
      },
      {
        label: 'Categories',
        value: catCount,
        icon: Tag,
        tone: 'bg-slate-100 text-navy border-t-navy-light',
        onClick: () => setCategoryFilter('All'),
      },
    ];
  }, [items, isNotices]);

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'All' ||
    typeFilter !== 'All' ||
    noticeBadgeFilter !== 'All' ||
    dateFrom !== '' ||
    dateTo !== '';

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setTypeFilter('All');
    setNoticeBadgeFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = items.filter((it) => {
      if (categoryFilter !== 'All' && it.category !== categoryFilter) return false;

      if (!isNotices && typeFilter !== 'All' && it.type !== typeFilter) return false;

      if (isNotices) {
        if (noticeBadgeFilter === 'new' && !it.isNew) return false;
        if (noticeBadgeFilter === 'attached' && !it.attachmentUrl) return false;
      }

      const itemDate = (it.date || '').slice(0, 10);
      if (dateFrom && itemDate && itemDate < dateFrom) return false;
      if (dateTo && itemDate && itemDate > dateTo) return false;

      if (q) {
        const hay = [
          it.title,
          it.refNo,
          it.summary,
          it.category,
          it.location,
          it.excerpt,
          it.content,
        ]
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
      const da = new Date(a.date || 0).getTime();
      const db = new Date(b.date || 0).getTime();
      return sortBy === 'oldest' ? da - db : db - da;
    });
  }, [
    items,
    search,
    categoryFilter,
    typeFilter,
    noticeBadgeFilter,
    dateFrom,
    dateTo,
    sortBy,
    isNotices,
  ]);

  return (
    <div className="space-y-6">
      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <button
              key={st.label}
              type="button"
              onClick={st.onClick}
              className={`text-left bg-white rounded-2xl border border-line border-t-4 ${st.tone.split(' ').find((c) => c.startsWith('border-t-')) || 'border-t-navy'} p-4 shadow-sm hover:shadow-card transition-all flex items-center justify-between gap-3`}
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
            </button>
          );
        })}
      </div>

      {/* Filter & Action Toolbar (Single-line layout) */}
      <div className="bg-white rounded-2xl border border-line p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
          {/* Searchbar + Both Date Filters on the same line */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1 min-w-0">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isNotices
                    ? 'Search by title, Ref No., summary, or category...'
                    : 'Search by title, category, location, or description...'
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs shrink-0">
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                title="From Date"
                className="px-2.5 py-2 rounded-xl border border-line bg-surface text-xs text-navy focus:bg-white focus:outline-none focus:border-emerald"
              />
              <span className="text-ink-muted font-medium">to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                title="To Date"
                className="px-2.5 py-2 rounded-xl border border-line bg-surface text-xs text-navy focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          {/* Sort, View Toggle, Reset, Primary CTA */}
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
              {isNotices ? 'Publish Notice' : 'Add News / Event'}
            </button>
          </div>
        </div>

        {/* Result Count */}
        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing <strong className="text-navy">{filtered.length}</strong> of{' '}
            <strong className="text-navy">{items.length}</strong>{' '}
            {isNotices ? 'notices' : 'news & events'}
          </span>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-line p-12 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center mx-auto text-ink-muted mb-3">
            {isNotices ? <Bell className="w-6 h-6" /> : <Newspaper className="w-6 h-6" />}
          </div>
          <h3 className="text-base font-bold text-navy">
            No {isNotices ? 'notices' : 'news or events'} match your filters
          </h3>
          <p className="text-xs text-ink-muted mt-1 max-w-sm mx-auto">
            Try clearing your search or date filters, or add a new record to publish it to the website.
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
        /* Modern Card Grid */
        isNotices ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-line p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          NOTICE_CAT_STYLES[item.category] || NOTICE_CAT_STYLES.General
                        }`}
                      >
                        {item.category}
                      </span>
                      {item.isNew && (
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-gold text-navy-dark">
                          New
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-ink-muted shrink-0">
                      {item.refNo}
                    </span>
                  </div>

                  <h4 className="font-bold text-navy text-base leading-snug line-clamp-2 group-hover:text-emerald transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-xs text-ink-muted mt-2 line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 text-xs text-ink-muted min-w-0">
                    <span className="inline-flex items-center gap-1 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-emerald" />
                      {formatDate(item.date)}
                    </span>
                    {item.attachmentUrl && (
                      <a
                        href={item.attachmentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-emerald font-semibold hover:underline truncate"
                        title={item.pdfLabel || 'Open Attachment'}
                      >
                        <Paperclip className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Attachment</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    )}
                  </div>

                  <div className="inline-flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      title="Edit Notice"
                      className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      title="Delete Notice"
                      className="p-2 rounded-lg border border-line text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* News & Events Card Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const isEvent = item.type === 'event';
              return (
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
                          <Newspaper className="w-8 h-8" />
                        </div>
                      )}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${
                            isEvent
                              ? 'bg-gold text-navy-dark'
                              : 'bg-emerald text-white'
                          }`}
                        >
                          {isEvent ? 'Upcoming Event' : 'News'}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted mb-2">
                        <span className="font-bold text-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {formatDate(item.date)}
                        </span>
                      </div>

                      <h4 className="font-bold text-navy text-base leading-snug line-clamp-2 group-hover:text-emerald transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-xs text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                        {item.excerpt || item.content}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-line bg-surface/40 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs text-ink-muted truncate">
                      <MapPin className="w-3.5 h-3.5 text-emerald shrink-0" />
                      <span className="truncate">{item.location || 'SIPS Campus'}</span>
                    </span>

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
              );
            })}
          </div>
        )
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="p-4">{isNotices ? 'Notice & Summary' : 'News / Event'}</th>
                  <th className="p-4">{isNotices ? 'Category & Status' : 'Type & Category'}</th>
                  <th className="p-4">{isNotices ? 'Date & Attachment' : 'Date & Location'}</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-surface/60">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {!isNotices && item.image && (
                          <img
                            src={item.image}
                            alt=""
                            className="w-12 h-10 rounded-lg object-cover border border-line shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-navy line-clamp-1">{item.title}</p>
                          <p className="text-xs text-ink-muted line-clamp-1">
                            {isNotices ? `${item.refNo || ''} • ${item.summary || ''}` : item.excerpt || item.content}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {!isNotices && (
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              item.type === 'event'
                                ? 'bg-gold-50 text-gold-dark'
                                : 'bg-navy-50 text-navy'
                            }`}
                          >
                            {item.type}
                          </span>
                        )}
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                          {item.category}
                        </span>
                        {isNotices && item.isNew && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gold text-navy-dark">
                            New
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-xs text-ink-muted">
                      <p className="font-medium text-navy">{formatDate(item.date)}</p>
                      {isNotices ? (
                        item.attachmentUrl && (
                          <a
                            href={item.attachmentUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-emerald font-semibold hover:underline mt-0.5"
                          >
                            <Paperclip className="w-3 h-3" /> Attachment
                          </a>
                        )
                      ) : (
                        <p className="text-[11px] truncate max-w-[180px]">{item.location || 'SIPS Campus'}</p>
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
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

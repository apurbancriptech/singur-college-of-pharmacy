import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  FileDown,
  Bell,
  Calendar as CalendarIcon,
  List,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { formatDate } from '../utils/helpers';
import { useToast } from '../components/common/ToastContext';

const categories = ['All', 'Admission', 'Examination', 'Academic', 'General'];
const ITEMS_PER_PAGE = 5;
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const categoryColors = {
  Admission: 'bg-emerald-50 text-emerald border-emerald/30',
  Examination: 'bg-gold-50 text-gold-dark border-gold/40',
  Academic: 'bg-navy-50 text-navy border-navy/20',
  General: 'bg-slate-100 text-ink-muted border-line',
};

export default function NoticeBoard() {
  const [viewMode, setViewMode] = useState('calendar'); // 'calendar' | 'list'
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [onlyNew, setOnlyNew] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);

  // Calendar state — initialized to Dec 2026 where sample notices are concentrated
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11); // 0-indexed (11 = December)
  const [selectedDate, setSelectedDate] = useState(null); // 'YYYY-MM-DD' or null

  const { notices: noticesData } = useSiteData();
  const { addToast } = useToast();
  const breadcrumbs = [{ label: 'Notice Board', path: '/notices' }];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = noticesData.filter((n) => {
      const matchCat = category === 'All' || n.category === category;
      const matchQ =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.refNo.toLowerCase().includes(q);
      const matchNew = !onlyNew || n.isNew;
      const matchFrom = !fromDate || n.date >= fromDate;
      const matchTo = !toDate || n.date <= toDate;
      return matchCat && matchQ && matchNew && matchFrom && matchTo;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.date.localeCompare(a.date);
      if (sortBy === 'oldest') return a.date.localeCompare(b.date);
      return a.title.localeCompare(b.title);
    });
  }, [noticesData, category, search, onlyNew, fromDate, toDate, sortBy]);

  const activeFilterCount = [
    category !== 'All',
    search.trim() !== '',
    fromDate !== '',
    toDate !== '',
    onlyNew,
    selectedDate !== null,
  ].filter(Boolean).length;

  const resetFilters = () => {
    setCategory('All');
    setSearch('');
    setFromDate('');
    setToDate('');
    setOnlyNew(false);
    setSortBy('newest');
    setSelectedDate(null);
    setPage(1);
  };

  // Group filtered notices by date string 'YYYY-MM-DD'
  const noticesByDate = useMemo(() => {
    const map = {};
    filtered.forEach((n) => {
      if (!map[n.date]) map[n.date] = [];
      map[n.date].push(n);
    });
    return map;
  }, [filtered]);

  // Build calendar grid cells for calYear / calMonth
  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(calMonth + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${calYear}-${mm}-${dd}`;
      cells.push({
        day: d,
        dateStr,
        notices: noticesByDate[dateStr] || [],
      });
    }
    return cells;
  }, [calYear, calMonth, noticesByDate]);

  const monthPrefix = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;
  const calendarSideNotices = useMemo(() => {
    if (selectedDate) {
      return filtered.filter((n) => n.date === selectedDate);
    }
    return filtered.filter((n) => n.date.startsWith(monthPrefix));
  }, [filtered, selectedDate, monthPrefix]);

  const prevMonth = () => {
    setSelectedDate(null);
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    setSelectedDate(null);
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <>
      <SEO
        title="Notice Board"
        description="Official admission, examination, academic, and general circulars from Singur Institute of Pharmaceutical Sciences."
        path="/notices"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Circulars & Orders"
        title="Institutional Notice Board"
        subtitle="Browse official circulars by calendar date, category, reference number, or date range."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-6">
          {/* Advanced Filtration Panel */}
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-navy font-bold text-sm">
                <SlidersHorizontal className="w-4 h-4 text-emerald" />
                <span>Advanced Notice Filters</span>
                {activeFilterCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald text-white text-[11px]">
                    {activeFilterCount} active
                  </span>
                )}
              </div>

              {/* View Mode Switcher & Reset */}
              <div className="flex flex-wrap items-center gap-2.5">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-line bg-white text-xs font-semibold text-ink-muted hover:text-navy transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Filters
                  </button>
                )}

                <div className="inline-flex rounded-lg border border-line bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('calendar')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      viewMode === 'calendar'
                        ? 'bg-navy text-white'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    <CalendarIcon className="w-3.5 h-3.5" />
                    Calendar View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                      viewMode === 'list'
                        ? 'bg-navy text-white'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    <List className="w-3.5 h-3.5" />
                    List View
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Controls Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
              {/* Keyword / Ref Search */}
              <div className="lg:col-span-4 relative">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search title, keyword, or Ref No..."
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                />
              </div>

              {/* From Date */}
              <div className="lg:col-span-2">
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    setPage(1);
                  }}
                  aria-label="From Date"
                  title="From Date"
                  className="w-full px-3 py-2.5 rounded-lg border border-line bg-white text-xs sm:text-sm text-ink focus:outline-none focus:border-emerald"
                />
              </div>

              {/* To Date */}
              <div className="lg:col-span-2">
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => {
                    setToDate(e.target.value);
                    setPage(1);
                  }}
                  aria-label="To Date"
                  title="To Date"
                  className="w-full px-3 py-2.5 rounded-lg border border-line bg-white text-xs sm:text-sm text-ink focus:outline-none focus:border-emerald"
                />
              </div>

              {/* Sort Order */}
              <div className="lg:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort notices"
                  className="w-full px-3 py-2.5 rounded-lg border border-line bg-white text-xs sm:text-sm text-ink focus:outline-none focus:border-emerald"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="title">Title (A–Z)</option>
                </select>
              </div>

              {/* Only New Toggle */}
              <div className="lg:col-span-2 flex items-center">
                <label className="inline-flex items-center gap-2 px-3 py-2.5 rounded-lg border border-line bg-white w-full cursor-pointer text-xs font-semibold text-navy">
                  <input
                    type="checkbox"
                    checked={onlyNew}
                    onChange={(e) => {
                      setOnlyNew(e.target.checked);
                      setPage(1);
                    }}
                    className="rounded border-line text-emerald focus:ring-emerald"
                  />
                  <span>New Only</span>
                </label>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat);
                      setPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      category === cat
                        ? 'bg-navy text-white'
                        : 'bg-white text-ink-muted border border-line hover:text-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs text-ink-muted">
                Showing <strong className="text-navy">{filtered.length}</strong> notice
                {filtered.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          {/* CALENDAR VIEW */}
          {viewMode === 'calendar' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Calendar Grid */}
              <div className="lg:col-span-7 rounded-2xl border border-line bg-white shadow-sm overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 bg-navy text-white">
                  <button
                    type="button"
                    onClick={prevMonth}
                    aria-label="Previous month"
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="text-center">
                    <h2 className="text-base sm:text-lg font-bold">
                      {MONTHS[calMonth]} {calYear}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={nextMonth}
                    aria-label="Next month"
                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Weekday Headers */}
                <div className="grid grid-cols-7 border-b border-line bg-surface text-center text-[11px] font-bold uppercase tracking-wider text-ink-muted">
                  {WEEKDAYS.map((wd) => (
                    <div key={wd} className="py-2.5">
                      {wd}
                    </div>
                  ))}
                </div>

                {/* Days Grid */}
                <div className="grid grid-cols-7 divide-x divide-y divide-line/70">
                  {calendarDays.map((cell, idx) => {
                    if (!cell) {
                      return <div key={`empty-${idx}`} className="min-h-[72px] sm:min-h-[86px] bg-surface/40" />;
                    }
                    const hasNotices = cell.notices.length > 0;
                    const isSelected = selectedDate === cell.dateStr;

                    return (
                      <button
                        key={cell.dateStr}
                        type="button"
                        onClick={() =>
                          setSelectedDate(isSelected ? null : cell.dateStr)
                        }
                        className={`min-h-[72px] sm:min-h-[86px] p-1.5 sm:p-2 text-left flex flex-col justify-between transition-colors ${
                          isSelected
                            ? 'bg-emerald-50 ring-2 ring-inset ring-emerald'
                            : hasNotices
                            ? 'bg-white hover:bg-navy-50/50'
                            : 'bg-white hover:bg-surface/60'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                            isSelected
                              ? 'bg-emerald text-white'
                              : hasNotices
                              ? 'bg-navy text-white'
                              : 'text-ink-muted'
                          }`}
                        >
                          {cell.day}
                        </span>

                        {hasNotices && (
                          <div className="space-y-1 mt-1 w-full">
                            {cell.notices.slice(0, 2).map((n) => (
                              <span
                                key={n.id}
                                className={`block truncate text-[10px] font-semibold px-1.5 py-0.5 rounded border ${
                                  categoryColors[n.category] || categoryColors.General
                                }`}
                              >
                                {n.category}
                              </span>
                            ))}
                            {cell.notices.length > 2 && (
                              <span className="block text-[10px] font-bold text-emerald">
                                +{cell.notices.length - 2} more
                              </span>
                            )}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Date / Month Notices Panel */}
              <div className="lg:col-span-5 rounded-2xl border border-line bg-surface p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                      {selectedDate ? 'Selected Date' : 'Monthly Circulars'}
                    </span>
                    <h3 className="text-lg font-bold text-navy">
                      {selectedDate
                        ? formatDate(selectedDate)
                        : `${MONTHS[calMonth]} ${calYear}`}
                    </h3>
                  </div>
                  {selectedDate && (
                    <button
                      type="button"
                      onClick={() => setSelectedDate(null)}
                      className="text-xs font-semibold text-emerald hover:underline"
                    >
                      Show Full Month
                    </button>
                  )}
                </div>

                {calendarSideNotices.length === 0 ? (
                  <div className="py-10 text-center text-sm text-ink-muted">
                    No notices published on {selectedDate ? formatDate(selectedDate) : 'this month'} matching your filters.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {calendarSideNotices.map((notice) => (
                      <div
                        key={notice.id}
                        className="rounded-xl border border-line bg-white p-4 shadow-sm space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${
                              categoryColors[notice.category] || categoryColors.General
                            }`}
                          >
                            {notice.category}
                          </span>
                          <span className="text-[11px] text-ink-muted">
                            {formatDate(notice.date)}
                          </span>
                        </div>
                        <Link
                          to={`/notices/${notice.id}`}
                          className="block text-sm font-bold text-navy hover:text-emerald transition-colors"
                        >
                          {notice.title}
                        </Link>
                        <p className="text-xs text-ink-muted line-clamp-2">{notice.summary}</p>
                        <div className="flex items-center justify-between pt-2 border-t border-line/60">
                          <span className="text-[11px] text-ink-muted">Ref: {notice.refNo}</span>
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/notices/${notice.id}`}
                              className="text-xs font-semibold text-navy hover:text-emerald"
                            >
                              Details
                            </Link>
                            <button
                              type="button"
                              onClick={() => {
                                if (notice.attachmentUrl) {
                                  window.open(notice.attachmentUrl, '_blank', 'noopener,noreferrer');
                                } else {
                                  addToast(`Downloading sample PDF: ${notice.title}`, 'info');
                                }
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-emerald hover:text-navy"
                            >
                              <FileDown className="w-3.5 h-3.5" />
                              PDF
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* LIST VIEW */
            <>
              <div className="rounded-2xl border border-line divide-y divide-line bg-white shadow-sm">
                {paginated.length === 0 ? (
                  <div className="p-10 text-center text-sm text-ink-muted">
                    No notices match your current filter.
                  </div>
                ) : (
                  paginated.map((notice) => (
                    <div
                      key={notice.id}
                      className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface/60 transition-colors"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0">
                          <Bell className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-50 text-emerald">
                              {notice.category}
                            </span>
                            <span className="text-xs text-ink-muted">{formatDate(notice.date)}</span>
                            <span className="text-xs text-ink-muted">Ref: {notice.refNo}</span>
                            {notice.isNew && (
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gold text-navy-dark">
                                New
                              </span>
                            )}
                          </div>
                          <Link
                            to={`/notices/${notice.id}`}
                            className="text-base font-bold text-navy hover:text-emerald transition-colors"
                          >
                            {notice.title}
                          </Link>
                          <p className="text-xs text-ink-muted mt-1">{notice.summary}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          to={`/notices/${notice.id}`}
                          className="px-3.5 py-2 rounded-lg border border-line text-xs font-semibold text-navy hover:bg-navy-50"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            if (notice.attachmentUrl) {
                              window.open(notice.attachmentUrl, '_blank', 'noopener,noreferrer');
                            } else {
                              addToast(`Downloading sample PDF: ${notice.title}`, 'info');
                            }
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-50 text-navy text-xs font-semibold hover:bg-emerald hover:text-white transition-colors"
                        >
                          <FileDown className="w-3.5 h-3.5" />
                          PDF
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {totalPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-2">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const p = idx + 1;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPage(p)}
                        className={`w-9 h-9 rounded-lg text-xs font-bold ${
                          page === p
                            ? 'bg-navy text-white'
                            : 'bg-surface border border-line text-navy hover:bg-navy-50'
                        }`}
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

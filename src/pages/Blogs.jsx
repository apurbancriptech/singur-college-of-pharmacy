import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Clock,
  Calendar as CalendarIcon,
  ArrowRight,
  Tag,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { formatDate } from '../utils/helpers';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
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

export default function Blogs() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11); // December 2026

  const { blogs: blogsData } = useSiteData();
  const breadcrumbs = [{ label: 'Blogs', path: '/blogs' }];
  const categories = ['All', ...new Set(blogsData.map((b) => b.category))];

  // Map publication dates to blog posts
  const postsByDate = useMemo(() => {
    const map = {};
    blogsData.forEach((b) => {
      if (!map[b.publishedAt]) map[b.publishedAt] = [];
      map[b.publishedAt].push(b);
    });
    return map;
  }, [blogsData]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) {
      const mm = String(calMonth + 1).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      const dateStr = `${calYear}-${mm}-${dd}`;
      cells.push({ day: d, dateStr, posts: postsByDate[dateStr] || [] });
    }
    return cells;
  }, [calYear, calMonth, postsByDate]);

  const prevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return blogsData.filter((b) => {
      const matchCat = category === 'All' || b.category === category;
      const matchDate = !selectedDate || b.publishedAt === selectedDate;
      const matchQ =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchDate && matchQ;
    });
  }, [category, selectedDate, search]);

  return (
    <>
      <SEO
        title="Blogs & Academic Insights"
        description="Read expert articles on pharmaceutical research, GPAT preparation, pharmacovigilance, analytical chemistry, and clinical pharmacy from SIPS faculty."
        path="/blogs"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Editorial & Insights"
        title="SIPS Pharmacy & Research Blog"
        subtitle="Articles, career guides, and scientific perspectives authored by our faculty and academic mentors."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Filter Bar + Blog Grid */}
            <div className="lg:col-span-8 space-y-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search articles, topics, or tags..."
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
                  />
                </div>
                {selectedDate && (
                  <button
                    type="button"
                    onClick={() => setSelectedDate(null)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-50 text-emerald text-xs font-semibold hover:bg-emerald hover:text-white transition-colors shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Date: {formatDate(selectedDate)} (Clear)
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      category === cat
                        ? 'bg-navy text-white'
                        : 'bg-surface text-ink-muted border border-line hover:text-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div className="rounded-2xl border border-line bg-surface p-12 text-center space-y-3">
                  <p className="text-sm text-ink-muted">
                    No blog articles match your current filter or selected date.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('All');
                      setSearch('');
                      setSelectedDate(null);
                    }}
                    className="text-xs font-bold text-emerald hover:underline"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filtered.map((post) => (
                    <article
                      key={post.id}
                      className="group rounded-2xl border border-line bg-surface overflow-hidden hover:bg-white hover:shadow-card-hover transition-all duration-300 flex flex-col"
                    >
                      <Link
                        to={`/blogs/${post.slug}`}
                        className="block h-48 overflow-hidden relative"
                      >
                        <img
                          src={post.image}
                          alt={post.alt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy/90 text-white text-[11px] font-semibold">
                          {post.category}
                        </span>
                      </Link>

                      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                        <div>
                          <div className="flex items-center gap-3 text-xs text-ink-muted mb-2">
                            <span className="inline-flex items-center gap-1">
                              <CalendarIcon className="w-3.5 h-3.5 text-emerald" />
                              {formatDate(post.publishedAt)}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-emerald" />
                              {post.readTime}
                            </span>
                          </div>

                          <Link to={`/blogs/${post.slug}`}>
                            <h2 className="text-lg font-bold text-navy group-hover:text-emerald transition-colors leading-snug">
                              {post.title}
                            </h2>
                          </Link>
                          <p className="mt-2 text-sm text-ink-muted leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>

                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-surface border border-line text-ink-muted"
                              >
                                <Tag className="w-2.5 h-2.5 text-emerald" />
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img
                              src={post.author.avatar}
                              alt={post.author.name}
                              loading="lazy"
                              className="w-8 h-8 rounded-full object-cover border border-line shrink-0"
                            />
                            <span className="text-xs font-semibold text-navy truncate">
                              {post.author.name}
                            </span>
                          </div>
                          <Link
                            to={`/blogs/${post.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald hover:text-navy shrink-0"
                          >
                            Read
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Right Sidebar: Small Interactive Calendar View + Recent Posts */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Compact Calendar Widget */}
              <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-sm">
                <div className="px-4 py-3.5 bg-navy text-white flex items-center justify-between">
                  <button
                    type="button"
                    onClick={prevMonth}
                    aria-label="Previous month"
                    className="p-1 rounded-md hover:bg-white/10 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-gold" />
                    <span className="text-sm font-bold">
                      {MONTHS[calMonth]} {calYear}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={nextMonth}
                    aria-label="Next month"
                    className="p-1 rounded-md hover:bg-white/10 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4 bg-white">
                  <div className="grid grid-cols-7 text-center text-[11px] font-bold text-ink-muted mb-2">
                    {WEEKDAYS.map((wd, i) => (
                      <div key={`${wd}-${i}`} className="py-1">
                        {wd}
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center">
                    {calendarDays.map((cell, idx) => {
                      if (!cell) return <div key={`empty-${idx}`} className="h-8" />;
                      const hasPosts = cell.posts.length > 0;
                      const isSelected = selectedDate === cell.dateStr;

                      return (
                        <button
                          key={cell.dateStr}
                          type="button"
                          disabled={!hasPosts}
                          onClick={() =>
                            setSelectedDate(isSelected ? null : cell.dateStr)
                          }
                          title={
                            hasPosts
                              ? `${cell.posts.length} article(s) on ${formatDate(cell.dateStr)}`
                              : undefined
                          }
                          className={`relative h-8 rounded-lg text-xs font-semibold flex items-center justify-center transition-all ${
                            isSelected
                              ? 'bg-emerald text-white shadow-sm'
                              : hasPosts
                              ? 'bg-navy-50 text-navy hover:bg-emerald/15 hover:text-emerald cursor-pointer'
                              : 'text-ink-muted/60 cursor-default'
                          }`}
                        >
                          <span>{cell.day}</span>
                          {hasPosts && !isSelected && (
                            <span className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 pt-3 border-t border-line flex items-center justify-between text-[11px] text-ink-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald" />
                      Published date (click to filter)
                    </span>
                    {selectedDate && (
                      <button
                        type="button"
                        onClick={() => setSelectedDate(null)}
                        className="font-bold text-emerald hover:underline"
                      >
                        Show All
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Recent Posts Mini List */}
              <div className="rounded-2xl border border-line bg-surface p-5 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy">
                  Recent Articles
                </h3>
                <div className="space-y-3">
                  {blogsData.slice(0, 4).map((item) => (
                    <Link
                      key={item.id}
                      to={`/blogs/${item.slug}`}
                      className="group flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-white transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="w-14 h-12 rounded-lg object-cover shrink-0 border border-line"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy group-hover:text-emerald transition-colors line-clamp-2 leading-snug">
                          {item.title}
                        </p>
                        <span className="text-[11px] text-ink-muted mt-1 block">
                          {formatDate(item.publishedAt)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  BookOpen,
  Star,
  Tag,
  Users,
  Award,
  Building2,
  Image as ImageIcon,
  Video,
  Play,
  Clock,
  Calendar,
  Mail,
  Settings2,
  LayoutGrid,
  List,
  RotateCcw,
  ArrowUpDown,
  ExternalLink,
  FolderOpen,
} from 'lucide-react';
import { formatDate } from '../../utils/helpers';

export default function MediaAcademicManagerView({
  sectionKey, // 'blogs' | 'faculty' | 'photos' | 'videos'
  items = [],
  facultyDepartments = [],
  onManageDepartments,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [featuredFilter, setFeaturedFilter] = useState('All'); // 'All' | 'featured' | 'standard'
  const [designationFilter, setDesignationFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState(sectionKey === 'faculty' ? 'name' : 'newest');
  const [viewMode, setViewMode] = useState('cards');

  const isBlogs = sectionKey === 'blogs';
  const isFaculty = sectionKey === 'faculty';
  const isPhotos = sectionKey === 'photos';
  const isVideos = sectionKey === 'videos';

  // Filter options
  const filterCategories = useMemo(() => {
    if (isFaculty) {
      return facultyDepartments;
    }
    return Array.from(new Set(items.map((it) => it.category).filter(Boolean)));
  }, [items, isFaculty, facultyDepartments]);

  const designations = useMemo(() => {
    if (!isFaculty) return [];
    return Array.from(new Set(items.map((it) => it.designation).filter(Boolean)));
  }, [items, isFaculty]);

  // Top KPI strip
  const stats = useMemo(() => {
    if (isBlogs) {
      const featuredCount = items.filter((it) => Boolean(it.featured)).length;
      const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
      const authorCount = new Set(items.map((it) => it.author?.name).filter(Boolean)).size;
      return [
        { label: 'Total Articles', value: items.length, icon: BookOpen, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Featured Posts', value: featuredCount, icon: Star, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Categories', value: catCount, icon: Tag, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Contributors', value: authorCount, icon: Users, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    if (isFaculty) {
      const deptCount = new Set(items.map((it) => it.department).filter(Boolean)).size;
      const seniorCount = items.filter((it) =>
        /(professor|principal|hod|head|dean)/i.test(it.designation || '')
      ).length;
      const phdCount = items.filter((it) => /ph\.?d/i.test(it.qualification || '')).length;
      return [
        { label: 'Total Faculty', value: items.length, icon: Users, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Departments', value: deptCount, icon: Building2, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Professors / Heads', value: seniorCount, icon: Award, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Ph.D. Holders', value: phdCount, icon: BookOpen, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    if (isPhotos) {
      const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
      const campusCount = items.filter((it) => /campus/i.test(it.category || '')).length;
      const labCount = items.filter((it) => /lab/i.test(it.category || '')).length;
      return [
        { label: 'Total Photos', value: items.length, icon: ImageIcon, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Albums / Categories', value: catCount, icon: FolderOpen, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Campus Photos', value: campusCount, icon: Building2, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Laboratory Photos', value: labCount, icon: Tag, tone: 'bg-slate-100 text-navy border-t-navy-light' },
      ];
    }
    // Videos
    const catCount = new Set(items.map((it) => it.category).filter(Boolean)).size;
    const withDescCount = items.filter((it) => Boolean(it.description && it.description.trim())).length;
    const tourCount = items.filter((it) => /tour|campus/i.test(it.category || '')).length;
    return [
      { label: 'Total Videos', value: items.length, icon: Video, tone: 'bg-navy-50 text-navy border-t-navy' },
      { label: 'Categories', value: catCount, icon: FolderOpen, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
      { label: 'Campus Tours', value: tourCount, icon: Play, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
      { label: 'With Descriptions', value: withDescCount, icon: BookOpen, tone: 'bg-slate-100 text-navy border-t-navy-light' },
    ];
  }, [items, isBlogs, isFaculty, isPhotos]);

  const hasActiveFilters =
    search.trim() !== '' ||
    categoryFilter !== 'All' ||
    featuredFilter !== 'All' ||
    designationFilter !== 'All' ||
    dateFrom !== '' ||
    dateTo !== '';

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('All');
    setFeaturedFilter('All');
    setDesignationFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = items.filter((it) => {
      if (isFaculty) {
        if (categoryFilter !== 'All' && it.department !== categoryFilter) return false;
        if (designationFilter !== 'All' && it.designation !== designationFilter) return false;
      } else {
        if (categoryFilter !== 'All' && it.category !== categoryFilter) return false;
      }

      if (isBlogs) {
        if (featuredFilter === 'featured' && !it.featured) return false;
        if (featuredFilter === 'standard' && it.featured) return false;
        const pubDate = (it.publishedAt || '').slice(0, 10);
        if (dateFrom && pubDate && pubDate < dateFrom) return false;
        if (dateTo && pubDate && pubDate > dateTo) return false;
      }

      if (q) {
        const hay = [
          it.title,
          it.name,
          it.category,
          it.department,
          it.designation,
          it.qualification,
          it.specialization,
          it.email,
          it.excerpt,
          it.description,
          it.author?.name,
          Array.isArray(it.tags) ? it.tags.join(' ') : '',
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name' || sortBy === 'title') {
        return (a.title || a.name || '').localeCompare(b.title || b.name || '');
      }
      if (sortBy === 'department') {
        return (a.department || '').localeCompare(b.department || '');
      }
      if (sortBy === 'designation') {
        return (a.designation || '').localeCompare(b.designation || '');
      }
      const da = new Date(a.publishedAt || a.created_at || 0).getTime();
      const db = new Date(b.publishedAt || b.created_at || 0).getTime();
      return sortBy === 'oldest' ? da - db : db - da;
    });
  }, [
    items,
    search,
    categoryFilter,
    featuredFilter,
    designationFilter,
    dateFrom,
    dateTo,
    sortBy,
    isBlogs,
    isFaculty,
  ]);

  const addLabel = isBlogs
    ? 'Publish Blog'
    : isFaculty
    ? 'Add Faculty'
    : isPhotos
    ? 'Add Photo'
    : 'Add Video';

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

      {/* Filter & Action Toolbar */}
      <div className="bg-white rounded-2xl border border-line p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
          {/* Search + Filters */}
          <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
            <div className="relative flex-1 min-w-[210px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  isBlogs
                    ? 'Search title, author, tags, or excerpt...'
                    : isFaculty
                    ? 'Search name, designation, department, specialization...'
                    : isPhotos
                    ? 'Search photo title or album category...'
                    : 'Search video title, category, or description...'
                }
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>

            {/* Category / Department Select */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald"
            >
              <option value="All">{isFaculty ? 'All Departments' : 'All Categories'}</option>
              {filterCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Blogs Extra Filters */}
            {isBlogs && (
              <>
                <select
                  value={featuredFilter}
                  onChange={(e) => setFeaturedFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald"
                >
                  <option value="All">All Posts</option>
                  <option value="featured">Featured Only</option>
                  <option value="standard">Standard Only</option>
                </select>
                <div className="flex items-center gap-1.5 text-xs">
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    title="Published From"
                    className="px-2.5 py-2 rounded-xl border border-line bg-surface text-xs text-navy focus:bg-white focus:outline-none focus:border-emerald"
                  />
                  <span className="text-ink-muted">to</span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    title="Published To"
                    className="px-2.5 py-2 rounded-xl border border-line bg-surface text-xs text-navy focus:bg-white focus:outline-none focus:border-emerald"
                  />
                </div>
              </>
            )}

            {/* Faculty Designation Filter */}
            {isFaculty && (
              <select
                value={designationFilter}
                onChange={(e) => setDesignationFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald"
              >
                <option value="All">All Designations</option>
                {designations.map((des) => (
                  <option key={des} value={des}>
                    {des}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Sort, View Toggle, Manage Depts, Reset, Add */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer"
              >
                {isFaculty ? (
                  <>
                    <option value="name">Name (A–Z)</option>
                    <option value="department">Department</option>
                    <option value="designation">Designation</option>
                  </>
                ) : (
                  <>
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">Title (A–Z)</option>
                  </>
                )}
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

            {isFaculty && onManageDepartments && (
              <button
                type="button"
                onClick={onManageDepartments}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-line bg-white text-navy text-xs font-semibold hover:border-emerald hover:text-emerald transition-colors"
              >
                <Settings2 className="w-4 h-4" />
                Manage Departments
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
            {isBlogs ? (
              <BookOpen className="w-6 h-6" />
            ) : isFaculty ? (
              <Users className="w-6 h-6" />
            ) : isPhotos ? (
              <ImageIcon className="w-6 h-6" />
            ) : (
              <Video className="w-6 h-6" />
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
          {/* BLOGS CARD VIEW */}
          {isBlogs && (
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
                          <BookOpen className="w-8 h-8" />
                        </div>
                      )}
                      {item.featured && (
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gold text-navy-dark text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                          <Star className="w-3 h-3 fill-current" />
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted mb-2">
                        <span className="font-bold text-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {item.readTime || '5 min read'}
                        </span>
                      </div>

                      <h4 className="font-bold text-navy text-base leading-snug line-clamp-2 group-hover:text-emerald transition-colors">
                        {item.title}
                      </h4>

                      <p className="text-xs text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 py-3.5 border-t border-line bg-surface/40 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {item.author?.avatar && (
                        <img
                          src={item.author.avatar}
                          alt={item.author.name}
                          className="w-8 h-8 rounded-full object-cover border border-line shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy truncate">
                          {item.author?.name || 'SIPS Editorial'}
                        </p>
                        <p className="text-[10px] text-ink-muted flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.publishedAt ? formatDate(item.publishedAt) : '—'}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit Blog"
                        className="p-2 rounded-lg border border-line bg-white text-navy hover:bg-navy-50 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Delete Blog"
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

          {/* FACULTY CARD VIEW */}
          {isFaculty && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl border border-line p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <img
                        src={
                          item.image ||
                          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
                        }
                        alt={item.name}
                        className="w-16 h-16 rounded-2xl object-cover border border-line shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald mb-1.5">
                          {item.department}
                        </span>
                        <h4 className="font-bold text-navy text-base leading-snug truncate">
                          {item.name}
                        </h4>
                        <p className="text-xs font-semibold text-ink-muted truncate mt-0.5">
                          {item.designation}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-surface border border-line/80">
                        <span className="block text-[10px] font-bold uppercase text-ink-muted">
                          Qualification
                        </span>
                        <span className="font-semibold text-navy truncate block mt-0.5">
                          {item.qualification || '—'}
                        </span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-surface border border-line/80">
                        <span className="block text-[10px] font-bold uppercase text-ink-muted">
                          Experience
                        </span>
                        <span className="font-semibold text-navy truncate block mt-0.5">
                          {item.experience || '—'}
                        </span>
                      </div>
                    </div>

                    {item.specialization && (
                      <p className="text-xs text-ink-muted mt-3 line-clamp-2">
                        <strong className="text-navy">Specialization:</strong> {item.specialization}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-2">
                    {item.email ? (
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-emerald truncate"
                      >
                        <Mail className="w-3.5 h-3.5 text-emerald shrink-0" />
                        <span className="truncate">{item.email}</span>
                      </a>
                    ) : (
                      <span className="text-xs text-ink-muted">No email listed</span>
                    )}

                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit Faculty"
                        className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50 transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Delete Faculty"
                        className="p-2 rounded-lg border border-line text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PHOTO GALLERY CARD VIEW */}
          {isPhotos && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl border border-line overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] bg-surface overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-navy/85 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <a
                      href={item.image}
                      target="_blank"
                      rel="noreferrer"
                      title="Open Full Image"
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/90 text-navy hover:text-emerald shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="p-4 flex items-center justify-between gap-2">
                    <h4 className="font-bold text-navy text-sm line-clamp-1">{item.title}</h4>
                    <div className="inline-flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit Photo"
                        className="p-1.5 rounded-lg border border-line text-navy hover:bg-navy-50"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Delete Photo"
                        className="p-1.5 rounded-lg border border-line text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* VIDEO GALLERY CARD VIEW */}
          {isVideos && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl border border-line overflow-hidden shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video bg-navy-dark overflow-hidden">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/50">
                          <Video className="w-10 h-10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald text-white text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                      {item.duration && (
                        <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/75 text-white text-[11px] font-mono font-semibold">
                          {item.duration}
                        </span>
                      )}
                      {item.videoUrl && (
                        <a
                          href={item.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          title="Open Video Link"
                          className="absolute inset-0 flex items-center justify-center"
                        >
                          <span className="w-12 h-12 rounded-full bg-white/95 text-navy flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </a>
                      )}
                    </div>

                    <div className="p-5">
                      <h4 className="font-bold text-navy text-base leading-snug line-clamp-2">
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
                    {item.videoUrl ? (
                      <a
                        href={item.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald hover:underline truncate"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        Watch / Preview
                      </a>
                    ) : (
                      <span className="text-xs text-ink-muted">No URL</span>
                    )}

                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onEdit(item)}
                        title="Edit Video"
                        className="p-2 rounded-lg border border-line bg-white text-navy hover:bg-navy-50"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        title="Delete Video"
                        className="p-2 rounded-lg border border-line bg-white text-red-600 hover:bg-red-50"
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
                  <th className="p-4">{isFaculty ? 'Faculty Member' : 'Title'}</th>
                  <th className="p-4">{isFaculty ? 'Department & Role' : 'Category'}</th>
                  <th className="p-4">
                    {isBlogs ? 'Published & Author' : isFaculty ? 'Qualification' : isVideos ? 'Duration' : 'Preview'}
                  </th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-surface/60">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {(item.image || item.thumbnail) && (
                          <img
                            src={item.image || item.thumbnail}
                            alt=""
                            className="w-11 h-11 rounded-lg object-cover border border-line shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-navy line-clamp-1">
                            {item.title || item.name}
                          </p>
                          <p className="text-xs text-ink-muted line-clamp-1">
                            {item.excerpt || item.specialization || item.description || ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                          {item.category || item.department}
                        </span>
                        {isFaculty && (
                          <span className="text-xs text-ink-muted">{item.designation}</span>
                        )}
                        {isBlogs && item.featured && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gold text-navy-dark">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-xs text-ink-muted">
                      {isBlogs ? (
                        <div>
                          <p className="font-medium text-navy">
                            {item.publishedAt ? formatDate(item.publishedAt) : '—'}
                          </p>
                          <p className="text-[11px]">{item.author?.name || ''}</p>
                        </div>
                      ) : isFaculty ? (
                        <span>
                          {item.qualification} {item.experience ? `• ${item.experience}` : ''}
                        </span>
                      ) : isVideos ? (
                        <span className="font-mono">{item.duration || '—'}</span>
                      ) : (
                        <a
                          href={item.image}
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald font-semibold hover:underline"
                        >
                          View Image
                        </a>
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

import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  UserCheck,
  Star,
  Clock,
  GraduationCap,
  Briefcase,
  Mail,
  LayoutGrid,
  List,
  RotateCcw,
  ArrowUpDown,
} from 'lucide-react';

const STATUS_BADGE = {
  Featured: 'bg-gold-50 text-gold-dark border-gold/40',
  Approved: 'bg-emerald-50 text-emerald border-emerald/30',
  Pending: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function AlumniManagerView({
  items = [],
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [batchFilter, setBatchFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('cards');

  const batches = useMemo(
    () => Array.from(new Set(items.map((it) => it.batch).filter(Boolean))).sort().reverse(),
    [items]
  );

  const stats = useMemo(() => {
    const featured = items.filter((it) => it.status === 'Featured').length;
    const pending = items.filter((it) => it.status === 'Pending').length;
    return [
      { label: 'Total Alumni', value: items.length, icon: UserCheck, tone: 'bg-navy-50 text-navy border-t-navy' },
      { label: 'Featured Profiles', value: featured, icon: Star, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
      { label: 'Pending Review', value: pending, icon: Clock, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
      { label: 'Batches Represented', value: batches.length, icon: GraduationCap, tone: 'bg-slate-100 text-navy border-t-navy-light' },
    ];
  }, [items, batches.length]);

  const hasActiveFilters = search.trim() !== '' || statusFilter !== 'All' || batchFilter !== 'All';

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setBatchFilter('All');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = items.filter((it) => {
      if (statusFilter !== 'All' && it.status !== statusFilter) return false;
      if (batchFilter !== 'All' && it.batch !== batchFilter) return false;
      if (q) {
        const hay = [it.name, it.batch, it.role, it.organization, it.email, it.story, it.status]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '');
      if (sortBy === 'batch') return (b.batch || '').localeCompare(a.batch || '');
      const da = new Date(a.created_at || 0).getTime();
      const db = new Date(b.created_at || 0).getTime();
      return db - da;
    });
  }, [items, search, statusFilter, batchFilter, sortBy]);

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
          <div className="flex flex-wrap xl:flex-nowrap items-center gap-2 flex-1 min-w-0">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search alumni name, batch, role, organization..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
            >
              <option value="All">All Statuses</option>
              <option value="Featured">Featured</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
            </select>

            <select
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
            >
              <option value="All">All Batches</option>
              {batches.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="name">Name (A–Z)</option>
                <option value="batch">Batch (Latest)</option>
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
              Add Alumni
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing <strong className="text-navy">{filtered.length}</strong> of{' '}
            <strong className="text-navy">{items.length}</strong> alumni profiles
          </span>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-line p-12 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center mx-auto text-ink-muted mb-3">
            <UserCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-navy">No matching alumni records</h3>
          <p className="text-xs text-ink-muted mt-1 max-w-sm mx-auto">
            Adjust your search or filters, or add a new alumni profile.
          </p>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl border border-line p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={
                        item.image ||
                        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
                      }
                      alt={item.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-line shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-navy text-base truncate">{item.name}</h4>
                      <span className="inline-block text-[11px] font-semibold text-emerald mt-0.5">
                        {item.batch}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border shrink-0 ${
                      STATUS_BADGE[item.status] || STATUS_BADGE.Pending
                    }`}
                  >
                    {item.status || 'Pending'}
                  </span>
                </div>

                {(item.role || item.organization) && (
                  <div className="mt-4 p-3 rounded-xl bg-surface border border-line/80 flex items-start gap-2 text-xs">
                    <Briefcase className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="font-bold text-navy truncate">{item.role || 'Alumni Member'}</p>
                      {item.organization && (
                        <p className="text-ink-muted truncate">{item.organization}</p>
                      )}
                    </div>
                  </div>
                )}

                {item.story && (
                  <p className="text-xs text-ink-muted mt-3 line-clamp-2 leading-relaxed">
                    {item.story}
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
                    title="Edit Alumni"
                    className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50 transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    title="Delete Alumni"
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
        <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="p-4">Alumni</th>
                  <th className="p-4">Role &amp; Organization</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-surface/60">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {item.image && (
                          <img
                            src={item.image}
                            alt=""
                            className="w-10 h-10 rounded-full object-cover border border-line shrink-0"
                          />
                        )}
                        <div>
                          <p className="font-bold text-navy">{item.name}</p>
                          <p className="text-xs text-emerald font-semibold">{item.batch}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 text-xs">
                      <p className="font-semibold text-navy">{item.role || '—'}</p>
                      <p className="text-ink-muted">{item.organization || '—'}</p>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                          STATUS_BADGE[item.status] || STATUS_BADGE.Pending
                        }`}
                      >
                        {item.status || 'Pending'}
                      </span>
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

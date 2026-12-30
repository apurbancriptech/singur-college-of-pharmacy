import { useState, useMemo } from 'react';
import {
  Search,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  XCircle,
  RefreshCw,
  Download,
  Mail,
  Phone,
  GraduationCap,
  MessageSquare,
  LayoutGrid,
  List,
  RotateCcw,
  ArrowUpDown,
  MapPin,
  Calendar,
} from 'lucide-react';
import AdminModal from './AdminModal';
import SingleDateRangePicker from './SingleDateRangePicker';
import { formatDate } from '../../utils/helpers';

const statusBadge = {
  Pending: 'bg-gold-50 text-gold-dark border-gold/40',
  Reviewed: 'bg-navy-50 text-navy border-navy/20',
  Approved: 'bg-emerald-50 text-emerald border-emerald/30',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
  New: 'bg-gold-50 text-gold-dark border-gold/40',
  'In Progress': 'bg-navy-50 text-navy border-navy/20',
  Resolved: 'bg-emerald-50 text-emerald border-emerald/30',
};

export default function SubmissionsManager({
  type, // 'admissions' | 'contacts'
  items = [],
  onStatusChange,
  onDelete,
  onRefresh,
}) {
  const isAdmissions = type === 'admissions';

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [programFilter, setProgramFilter] = useState('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'cards'
  const [selected, setSelected] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const statuses = isAdmissions
    ? ['Pending', 'Reviewed', 'Approved', 'Rejected']
    : ['New', 'In Progress', 'Resolved'];

  const programsOrCourses = useMemo(() => {
    const key = isAdmissions ? 'program' : 'course';
    return Array.from(new Set(items.map((it) => it[key]).filter(Boolean)));
  }, [items, isAdmissions]);

  const stats = useMemo(() => {
    if (isAdmissions) {
      const pending = items.filter((i) => i.status === 'Pending').length;
      const approved = items.filter((i) => i.status === 'Approved' || i.status === 'Reviewed').length;
      const rejected = items.filter((i) => i.status === 'Rejected').length;
      return [
        { label: 'Total Applications', value: items.length, icon: GraduationCap, tone: 'bg-navy-50 text-navy border-t-navy' },
        { label: 'Pending Review', value: pending, icon: Clock, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
        { label: 'Reviewed / Approved', value: approved, icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
        { label: 'Rejected', value: rejected, icon: XCircle, tone: 'bg-red-50 text-red-600 border-t-red-500' },
      ];
    }
    const newCount = items.filter((i) => i.status === 'New').length;
    const inProgress = items.filter((i) => i.status === 'In Progress').length;
    const resolved = items.filter((i) => i.status === 'Resolved').length;
    return [
      { label: 'Total Enquiries', value: items.length, icon: MessageSquare, tone: 'bg-navy-50 text-navy border-t-navy' },
      { label: 'New / Unread', value: newCount, icon: Clock, tone: 'bg-gold-50 text-gold-dark border-t-gold' },
      { label: 'In Progress', value: inProgress, icon: RefreshCw, tone: 'bg-emerald-50 text-emerald border-t-emerald' },
      { label: 'Resolved', value: resolved, icon: CheckCircle2, tone: 'bg-slate-100 text-navy border-t-navy-light' },
    ];
  }, [items, isAdmissions]);

  const hasActiveFilters =
    search.trim() !== '' ||
    statusFilter !== 'All' ||
    programFilter !== 'All' ||
    dateFrom !== '' ||
    dateTo !== '';

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('All');
    setProgramFilter('All');
    setDateFrom('');
    setDateTo('');
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = items.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      const progVal = isAdmissions ? item.program : item.course;
      if (programFilter !== 'All' && progVal !== programFilter) return false;

      const created = item.created_at ? String(item.created_at).slice(0, 10) : '';
      if (dateFrom && created && created < dateFrom) return false;
      if (dateTo && created && created > dateTo) return false;

      if (q) {
        const hay = [
          item.id,
          item.full_name,
          item.name,
          item.email,
          item.phone,
          item.program,
          item.city,
          item.course,
          item.message,
          item.father_name,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name') {
        return (a.full_name || a.name || '').localeCompare(b.full_name || b.name || '');
      }
      const da = new Date(a.created_at || 0).getTime();
      const db = new Date(b.created_at || 0).getTime();
      return sortBy === 'oldest' ? da - db : db - da;
    });
  }, [items, search, statusFilter, programFilter, dateFrom, dateTo, sortBy, isAdmissions]);

  const handleRefreshClick = async () => {
    if (!onRefresh) return;
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  const handleExportCsv = () => {
    if (filtered.length === 0) return;
    const headers = isAdmissions
      ? [
          'ID',
          'Full Name',
          'Program',
          'Admission Mode',
          'DOB',
          'Gender',
          'Category',
          'Father Name',
          'Mother Name',
          'Email',
          'Phone',
          'Guardian Phone',
          '10th %',
          'Board',
          'Stream',
          '10+2 %',
          'Passing Year',
          'Entrance Rank',
          'Hostel',
          'Transport',
          'Address',
          'City',
          'State',
          'PIN Code',
          'Remarks',
          'Declaration Accepted',
          'Status',
          'Submitted At',
        ]
      : ['ID', 'Name', 'Email', 'Phone', 'Course', 'Message', 'Status', 'Submitted At'];

    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filtered.map((item) =>
      isAdmissions
        ? [
            item.id,
            item.full_name,
            item.program,
            item.admission_mode,
            item.dob ? String(item.dob).slice(0, 10) : '',
            item.gender,
            item.category,
            item.father_name,
            item.mother_name,
            item.email,
            item.phone,
            item.guardian_phone,
            item.tenth_percentage,
            item.board,
            item.stream,
            item.percentage,
            item.passing_year,
            item.entrance_rank,
            item.hostel_required,
            item.transport_required,
            item.address,
            item.city,
            item.state,
            item.pin_code,
            item.remarks,
            item.declaration_accepted === 0 ? 'No' : 'Yes',
            item.status,
            item.created_at,
          ]
        : [
            item.id,
            item.name,
            item.email,
            item.phone,
            item.course,
            item.message,
            item.status,
            item.created_at,
          ]
    );

    const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sips-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleModalStatusChange = async (id, newStatus) => {
    await onStatusChange(id, newStatus);
    setSelected((prev) => (prev && prev.id === id ? { ...prev, status: newStatus } : prev));
  };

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
            <div className="relative flex-1 min-w-[180px]">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone, program..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>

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
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald shrink-0"
            >
              <option value="All">{isAdmissions ? 'All Programs' : 'All Subjects'}</option>
              {programsOrCourses.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <SingleDateRangePicker
              dateFrom={dateFrom}
              dateTo={dateTo}
              onChange={({ from, to }) => {
                setDateFrom(from);
                setDateTo(to);
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy">
              <ArrowUpDown className="w-3.5 h-3.5 text-ink-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="name">Name (A–Z)</option>
              </select>
            </div>

            <div className="inline-flex rounded-xl border border-line bg-surface p-0.5">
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

            {onRefresh && (
              <button
                type="button"
                onClick={handleRefreshClick}
                disabled={refreshing}
                title="Refresh from MySQL"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-white text-xs font-semibold text-navy hover:bg-surface disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filtered.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark disabled:opacity-50 shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing <strong className="text-navy">{filtered.length}</strong> of{' '}
            <strong className="text-navy">{items.length}</strong>{' '}
            {isAdmissions ? 'applications' : 'enquiries'}
          </span>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-line p-12 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-line flex items-center justify-center mx-auto text-ink-muted mb-3">
            {isAdmissions ? <GraduationCap className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
          </div>
          <h3 className="text-base font-bold text-navy">
            No {isAdmissions ? 'admission applications' : 'contact enquiries'} found
          </h3>
          <p className="text-xs text-ink-muted mt-1 max-w-sm mx-auto">
            Try clearing your search or filters, or click Refresh to sync with MySQL.
          </p>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-line p-5 shadow-sm hover:shadow-card transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[11px] font-mono font-semibold text-ink-muted">
                      #{item.id}
                    </span>
                    <h4 className="font-bold text-navy text-base leading-snug">
                      {item.full_name || item.name}
                    </h4>
                  </div>
                  <select
                    value={item.status}
                    onChange={(e) => onStatusChange(item.id, e.target.value)}
                    className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border focus:outline-none ${
                      statusBadge[item.status] || statusBadge.Pending
                    }`}
                  >
                    {statuses.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3 rounded-xl bg-surface border border-line/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-emerald">
                      {isAdmissions ? item.program : item.course}
                    </span>
                    {isAdmissions && item.percentage && (
                      <span className="font-semibold text-navy">10+2: {item.percentage}</span>
                    )}
                  </div>
                  {isAdmissions ? (
                    <>
                      <p className="text-ink-muted flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {item.city || '—'} {item.pin_code ? `- ${item.pin_code}` : ''}{' '}
                        {item.admission_mode ? `• ${item.admission_mode}` : ''}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.gender && (
                          <span className="px-2 py-0.5 rounded bg-white border border-line text-[10px] font-semibold text-navy">
                            {item.gender}
                          </span>
                        )}
                        {item.category && (
                          <span className="px-2 py-0.5 rounded bg-white border border-line text-[10px] font-semibold text-navy">
                            {item.category}
                          </span>
                        )}
                        {item.board && (
                          <span className="px-2 py-0.5 rounded bg-white border border-line text-[10px] font-semibold text-navy">
                            {item.board} {item.stream ? `(${item.stream})` : ''}
                          </span>
                        )}
                        {item.tenth_percentage && (
                          <span className="px-2 py-0.5 rounded bg-white border border-line text-[10px] font-semibold text-navy">
                            10th: {item.tenth_percentage}
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <p className="text-ink-muted line-clamp-2">{item.message}</p>
                  )}
                </div>

                <div className="mt-3 space-y-1 text-xs text-ink-muted">
                  <p className="flex items-center gap-1.5 truncate">
                    <Phone className="w-3.5 h-3.5 text-emerald shrink-0" />
                    {item.phone}
                    {isAdmissions && item.guardian_phone ? ` (G: ${item.guardian_phone})` : ''}
                  </p>
                  <p className="flex items-center gap-1.5 truncate">
                    <Mail className="w-3.5 h-3.5 text-emerald shrink-0" />
                    {item.email}
                  </p>
                  {isAdmissions && (item.hostel_required || item.transport_required) && (
                    <p className="text-[11px] text-ink-muted pt-0.5">
                      Hostel: <strong className="text-navy">{item.hostel_required || 'No'}</strong> • Bus:{' '}
                      <strong className="text-navy">{item.transport_required || 'No'}</strong>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(item.created_at)}
                </span>

                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    title="View Details"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-line text-xs font-semibold text-navy hover:bg-navy-50"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(item.id)}
                    title="Delete Record"
                    className="p-1.5 rounded-lg border border-line text-red-600 hover:bg-red-50"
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
                  <th className="p-4">{isAdmissions ? 'Applicant & Personal' : 'Sender'}</th>
                  <th className="p-4">{isAdmissions ? 'Program & Academics' : 'Course / Subject'}</th>
                  <th className="p-4">{isAdmissions ? 'Contact & Address' : 'Contact'}</th>
                  {isAdmissions && <th className="p-4">Facilities</th>}
                  <th className="p-4">Status</th>
                  <th className="p-4">Submitted</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-surface/60">
                    <td className="p-4">
                      <p className="font-bold text-navy">{item.full_name || item.name}</p>
                      {isAdmissions ? (
                        <div className="text-xs text-ink-muted space-y-0.5 mt-0.5">
                          <p>
                            #{item.id} • {item.gender || '—'} / {item.category || '—'}
                          </p>
                          {item.father_name && <p>Guardian: {item.father_name}</p>}
                        </div>
                      ) : (
                        <p className="text-xs text-ink-muted">#{item.id}</p>
                      )}
                    </td>
                    <td className="p-4">
                      {isAdmissions ? (
                        <div className="space-y-0.5">
                          <span className="font-semibold text-emerald">{item.program}</span>
                          {item.admission_mode && (
                            <p className="text-[11px] text-navy font-medium">{item.admission_mode}</p>
                          )}
                          <p className="text-xs text-ink-muted">
                            10th: {item.tenth_percentage || '—'} • 10+2: {item.percentage || '—'} (
                            {item.board || '—'} {item.stream || ''})
                          </p>
                          {item.entrance_rank && (
                            <p className="text-[11px] text-gold-dark font-semibold">
                              Rank: {item.entrance_rank}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div>
                          <span className="font-semibold text-navy">{item.course}</span>
                          <p className="text-xs text-ink-muted line-clamp-1 max-w-xs">
                            {item.message}
                          </p>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-xs text-ink-muted space-y-0.5">
                      <p className="font-medium text-navy">{item.phone}</p>
                      <p>{item.email}</p>
                      {isAdmissions && item.city && (
                        <p className="text-[11px]">
                          {item.city}, {item.state || 'West Bengal'} {item.pin_code ? `- ${item.pin_code}` : ''}
                        </p>
                      )}
                    </td>
                    {isAdmissions && (
                      <td className="p-4 text-xs text-ink-muted space-y-0.5">
                        <p>Hostel: {item.hostel_required || 'No'}</p>
                        <p>Bus: {item.transport_required || 'No'}</p>
                      </td>
                    )}
                    <td className="p-4">
                      <select
                        value={item.status}
                        onChange={(e) => onStatusChange(item.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border focus:outline-none ${
                          statusBadge[item.status] || statusBadge.Pending
                        }`}
                      >
                        {statuses.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 text-xs text-ink-muted">{formatDate(item.created_at)}</td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelected(item)}
                          title="View Details"
                          className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(item.id)}
                          title="Delete Record"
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

      {/* Details Modal */}
      <AdminModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={isAdmissions ? 'Admission Application Details' : 'Contact Enquiry Details'}
      >
        {selected && (
          <div className="space-y-4 text-sm">
            {isAdmissions ? (
              <div className="space-y-5">
                {[
                  {
                    section: '1. Applicant Personal Details',
                    fields: [
                      ['Application Ref', `#${selected.id}`],
                      ['Full Name', selected.full_name || '—'],
                      ['Date of Birth', selected.dob ? formatDate(selected.dob) : '—'],
                      ['Gender', selected.gender || '—'],
                      ['Category', selected.category || '—'],
                      ["Father's / Guardian's Name", selected.father_name || '—'],
                      ["Mother's Name", selected.mother_name || '—'],
                    ],
                  },
                  {
                    section: '2. Contact & Address Details',
                    fields: [
                      ['Email', selected.email || '—'],
                      ['Applicant Mobile', selected.phone || '—'],
                      ['Guardian Mobile', selected.guardian_phone || '—'],
                      ['PIN Code', selected.pin_code || '—'],
                      ['City / District', selected.city || '—'],
                      ['State', selected.state || '—'],
                      ['Residential Address', selected.address || '—'],
                    ],
                  },
                  {
                    section: '3. Academic & Program Details',
                    fields: [
                      ['Program Applying For', selected.program || '—'],
                      ['Admission Mode / Quota', selected.admission_mode || '—'],
                      ['10th Percentage / CGPA', selected.tenth_percentage || '—'],
                      ['10+2 Qualifying Board', selected.board || '—'],
                      ['10+2 Stream', selected.stream || '—'],
                      ['10+2 Aggregate (%)', selected.percentage || '—'],
                      ['Passing Year', selected.passing_year || '—'],
                      ['Entrance Exam & Rank', selected.entrance_rank || '—'],
                    ],
                  },
                  {
                    section: '4. Campus Facilities, Declaration & Remarks',
                    fields: [
                      ['Hostel Facility Required', selected.hostel_required || 'No'],
                      ['College Bus / Transport', selected.transport_required || 'No'],
                      [
                        'Declaration Accepted',
                        selected.declaration_accepted === 0 ? 'No' : 'Yes (Confirmed)',
                      ],
                      ['Submitted On', selected.created_at ? formatDate(selected.created_at) : '—'],
                      ['Additional Remarks', selected.remarks || '—'],
                    ],
                  },
                ].map((group) => (
                  <div key={group.section} className="space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-emerald border-b border-line pb-1.5">
                      {group.section}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {group.fields.map(([label, val]) => (
                        <div
                          key={label}
                          className={`p-3 rounded-xl bg-surface border border-line ${
                            label === 'Residential Address' || label === 'Additional Remarks'
                              ? 'sm:col-span-2'
                              : ''
                          }`}
                        >
                          <span className="block text-[10px] font-bold uppercase text-ink-muted">
                            {label}
                          </span>
                          <span className="font-semibold text-navy break-words text-xs sm:text-sm">
                            {val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-surface border border-line">
                  <span className="block text-[11px] font-bold uppercase text-ink-muted">Sender</span>
                  <span className="font-bold text-navy">{selected.name}</span> ({selected.email} •{' '}
                  {selected.phone})
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-line">
                  <span className="block text-[11px] font-bold uppercase text-ink-muted">
                    Interested Course
                  </span>
                  <span className="font-semibold text-emerald">{selected.course}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface border border-line">
                  <span className="block text-[11px] font-bold uppercase text-ink-muted">Message</span>
                  <p className="text-navy mt-1 whitespace-pre-line">{selected.message}</p>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                <div className="flex items-center gap-1.5">
                  {selected.status === 'Approved' || selected.status === 'Resolved' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald" />
                  ) : selected.status === 'Rejected' ? (
                    <XCircle className="w-4 h-4 text-red-600" />
                  ) : (
                    <Clock className="w-4 h-4 text-gold-dark" />
                  )}
                  <span>Status:</span>
                </div>
                <select
                  value={selected.status}
                  onChange={(e) => handleModalStatusChange(selected.id, e.target.value)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border focus:outline-none ${
                    statusBadge[selected.status] || statusBadge.Pending
                  }`}
                >
                  {statuses.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1 text-navy hover:text-emerald font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={`tel:${selected.phone}`}
                    className="inline-flex items-center gap-1 text-navy hover:text-emerald font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg bg-navy text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  );
}

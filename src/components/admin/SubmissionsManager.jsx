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
} from 'lucide-react';
import AdminModal from './AdminModal';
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
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const statuses =
    type === 'admissions'
      ? ['All', 'Pending', 'Reviewed', 'Approved', 'Rejected']
      : ['All', 'New', 'In Progress', 'Resolved'];

  const statusCounts = useMemo(() => {
    const counts = { All: items.length };
    items.forEach((item) => {
      counts[item.status] = (counts[item.status] || 0) + 1;
    });
    return counts;
  }, [items]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchStatus = statusFilter === 'All' || item.status === statusFilter;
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
      const matchQ = !q || hay.includes(q);
      return matchStatus && matchQ;
    });
  }, [items, search, statusFilter]);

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
    const headers =
      type === 'admissions'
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
            'Status',
            'Submitted At',
          ]
        : ['ID', 'Name', 'Email', 'Phone', 'Course', 'Message', 'Status', 'Submitted At'];

    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = filtered.map((item) =>
      type === 'admissions'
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
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {statuses.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                statusFilter === st
                  ? 'bg-navy text-white'
                  : 'bg-white text-ink-muted border border-line hover:text-navy'
              }`}
            >
              {st} ({statusCounts[st] || 0})
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, phone, program..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
            />
          </div>

          {onRefresh && (
            <button
              type="button"
              onClick={handleRefreshClick}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-line bg-white text-xs font-semibold text-navy hover:bg-surface disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          )}

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="p-4">Applicant / Sender</th>
                <th className="p-4">{type === 'admissions' ? 'Program & Marks' : 'Course / Subject'}</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Status</th>
                <th className="p-4">Submitted</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-ink-muted">
                    No {type} found in MySQL database.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-surface/60">
                    <td className="p-4">
                      <p className="font-bold text-navy">{item.full_name || item.name}</p>
                      <p className="text-xs text-ink-muted">{item.city || item.email}</p>
                    </td>
                    <td className="p-4">
                      {type === 'admissions' ? (
                        <div>
                          <span className="font-semibold text-emerald">{item.program}</span>
                          <p className="text-xs text-ink-muted">10+2: {item.percentage}</p>
                        </div>
                      ) : (
                        <div>
                          <span className="font-semibold text-navy">{item.course}</span>
                          <p className="text-xs text-ink-muted line-clamp-1 max-w-xs">{item.message}</p>
                        </div>
                      )}
                    </td>
                    <td className="p-4 text-xs text-ink-muted">
                      <p>{item.phone}</p>
                      <p>{item.email}</p>
                    </td>
                    <td className="p-4">
                      <select
                        value={item.status}
                        onChange={(e) => onStatusChange(item.id, e.target.value)}
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full border focus:outline-none ${
                          statusBadge[item.status] || statusBadge.Pending
                        }`}
                      >
                        {statuses
                          .filter((s) => s !== 'All')
                          .map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                      </select>
                    </td>
                    <td className="p-4 text-xs text-ink-muted">
                      {formatDate(item.created_at)}
                    </td>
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      <AdminModal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={type === 'admissions' ? 'Admission Application Details' : 'Contact Enquiry Details'}
      >
        {selected && (
          <div className="space-y-4 text-sm">
            {type === 'admissions' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  ['Full Name', selected.full_name],
                  ['Program', selected.program],
                  ['Admission Mode', selected.admission_mode],
                  ['Date of Birth', selected.dob ? formatDate(selected.dob) : '—'],
                  ['Gender / Category', `${selected.gender || '—'} / ${selected.category || '—'}`],
                  ['Father / Guardian', selected.father_name || '—'],
                  ['Mother Name', selected.mother_name || '—'],
                  ['Email', selected.email],
                  ['Mobile', selected.phone],
                  ['Guardian Mobile', selected.guardian_phone || '—'],
                  ['10th Marks', selected.tenth_percentage || '—'],
                  ['10+2 Board / Stream', `${selected.board || '—'} (${selected.stream || '—'})`],
                  ['10+2 Aggregate', `${selected.percentage} (${selected.passing_year || ''})`],
                  ['Entrance Rank', selected.entrance_rank || '—'],
                  ['Hostel / Transport', `${selected.hostel_required} / ${selected.transport_required}`],
                  ['Address', `${selected.address || ''}, ${selected.city}, ${selected.state} - ${selected.pin_code}`],
                ].map(([label, val]) => (
                  <div key={label} className="p-3 rounded-xl bg-surface border border-line">
                    <span className="block text-[11px] font-bold uppercase text-ink-muted">
                      {label}
                    </span>
                    <span className="font-semibold text-navy break-words">{val}</span>
                  </div>
                ))}
                {selected.remarks && (
                  <div className="sm:col-span-2 p-3 rounded-xl bg-surface border border-line">
                    <span className="block text-[11px] font-bold uppercase text-ink-muted">
                      Remarks
                    </span>
                    <span className="text-navy">{selected.remarks}</span>
                  </div>
                )}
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
                  {statuses
                    .filter((s) => s !== 'All')
                    .map((st) => (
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

import { useState } from 'react';
import { Plus, Pencil, Trash2, Search, Upload, FileText, X, Settings2, Check } from 'lucide-react';
import AdminModal from './AdminModal';
import BlogEditorFields from './BlogEditorFields';
import NoticesNewsManagerView from './NoticesNewsManagerView';
import MediaAcademicManagerView from './MediaAcademicManagerView';
import ResourcesCampusManagerView from './ResourcesCampusManagerView';
import AlumniManagerView from './AlumniManagerView';
import { formatDate } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/DataContext';
import { useToast } from '../common/ToastContext';

export default function ContentManager({
  sectionKey, // 'notices' | 'news-events' | 'blogs' | 'faculty' | 'photos' | 'videos'
  items = [],
  onSave,
  onDelete,
}) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [customDeptMode, setCustomDeptMode] = useState(false);
  const [deptModalOpen, setDeptModalOpen] = useState(false);
  const [newDeptName, setNewDeptName] = useState('');
  const [editingDeptId, setEditingDeptId] = useState(null);
  const [editingDeptName, setEditingDeptName] = useState('');
  const [facCatFilter, setFacCatFilter] = useState('All');
  const [customCatMode, setCustomCatMode] = useState(false);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editingCatName, setEditingCatName] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { token, authFetch } = useAuth();
  const {
    facultyDepartments: managedDepts,
    facilityCategories: managedFacCats,
    refreshData,
  } = useSiteData();
  const { addToast } = useToast();

  const handleAddFacCategory = async (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      await authFetch('/api/admin/facility-categories', {
        method: 'POST',
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      setNewCatName('');
      await refreshData();
      addToast('Facility category added & synced!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to add category', 'error');
    }
  };

  const handleRenameFacCategory = async (id) => {
    if (!editingCatName.trim()) return;
    try {
      await authFetch(`/api/admin/facility-categories/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ name: editingCatName.trim() }),
      });
      setEditingCatId(null);
      setEditingCatName('');
      await refreshData();
      addToast('Facility category renamed & synced!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to rename category', 'error');
    }
  };

  const handleDeleteFacCategory = async (id) => {
    if (!window.confirm('Remove this category from the dropdown list?')) return;
    try {
      await authFetch(`/api/admin/facility-categories/${id}`, { method: 'DELETE' });
      await refreshData();
      addToast('Facility category removed & synced!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to remove category', 'error');
    }
  };

  const handleAddDepartment = async (e) => {
    e.preventDefault();
    if (!newDeptName.trim()) return;
    try {
      await authFetch('/api/admin/faculty-departments', {
        method: 'POST',
        body: JSON.stringify({ name: newDeptName.trim() }),
      });
      setNewDeptName('');
      await refreshData();
      addToast('Department added & synced!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to add department', 'error');
    }
  };

  const handleRenameDepartment = async (id) => {
    if (!editingDeptName.trim()) return;
    try {
      await authFetch(`/api/admin/faculty-departments/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ name: editingDeptName.trim() }),
      });
      setEditingDeptId(null);
      setEditingDeptName('');
      await refreshData();
      addToast('Department renamed & synced across faculty!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to rename department', 'error');
    }
  };

  const handleDeleteDepartment = async (id) => {
    if (!window.confirm('Remove this department from the dropdown list?')) return;
    try {
      await authFetch(`/api/admin/faculty-departments/${id}`, { method: 'DELETE' });
      await refreshData();
      addToast('Department removed & synced!', 'success');
    } catch (err) {
      addToast(err.message || 'Failed to remove department', 'error');
    }
  };

  const handleFileUpload = async (file, targetField, updatePdfLabel = false) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: fd,
      });
      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(
          'Backend server returned an unexpected response. Please restart "npm run dev" so the upload API is active.'
        );
      }
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      const formattedSize =
        data.size >= 1024 * 1024
          ? `${(data.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.max(1, Math.round((data.size || 0) / 1024))} KB`;
      setForm((prev) => ({
        ...prev,
        [targetField]: data.url,
        ...(updatePdfLabel ? { pdfLabel: data.originalName || 'Download Attachment' } : {}),
        ...(sectionKey === 'downloads' && data.size ? { size: formattedSize } : {}),
      }));
      addToast(`Uploaded ${data.originalName}`, 'success');
    } catch (err) {
      addToast(err.message || 'File upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const openCreate = () => {
    setEditing(null);
    setCustomDeptMode(false);
    setCustomCatMode(false);
    const today = new Date().toISOString().slice(0, 10);
    if (sectionKey === 'notices') {
      setForm({
        title: '',
        date: today,
        category: 'Academic',
        isNew: true,
        refNo: `SIPS/${new Date().getFullYear()}/01`,
        summary: '',
        bodyText: '',
        pdfLabel: 'Download Circular (PDF)',
        attachmentUrl: '',
      });
    } else if (sectionKey === 'news-events') {
      setForm({
        type: 'news',
        title: '',
        date: today,
        category: 'Academic Seminar',
        location: 'SIPS Main Auditorium',
        image:
          'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
        excerpt: '',
        content: '',
      });
    } else if (sectionKey === 'blogs') {
      setForm({
        title: '',
        category: 'Pharmaceutical Research',
        publishedAt: today,
        readTime: '5 min read',
        featured: false,
        authorName: 'Prof. (Dr.) Anirban Chatterjee',
        authorRole: 'Principal & Professor of Pharmaceutics',
        authorAvatar:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        image:
          'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80',
        excerpt: '',
        tagsText: 'Pharmaceutics, Research',
        keyTakeaways: [''],
        sections: [
          {
            heading: 'Overview',
            paragraphsText: '',
            quote: '',
            includeInToc: true,
            tocLabel: '',
          },
        ],
      });
    } else if (sectionKey === 'faculty') {
      setForm({
        name: '',
        designation: 'Assistant Professor',
        department: 'Pharmaceutics',
        qualification: 'M.Pharm',
        experience: '5 Years',
        publications: '10 Peer-Reviewed Papers',
        specialization: '',
        email: '',
        image:
          'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      });
    } else if (sectionKey === 'photos') {
      setForm({
        title: '',
        category: 'Campus',
        image:
          'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80',
      });
    } else if (sectionKey === 'videos') {
      setForm({
        title: '',
        category: 'Campus Tour',
        duration: '03:30',
        thumbnail:
          'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        description: '',
      });
    } else if (sectionKey === 'downloads') {
      setForm({
        title: '',
        category: 'Admissions',
        size: '1.0 MB',
        fileUrl: '',
        description: '',
      });
    } else if (sectionKey === 'disclosures') {
      setForm({
        title: '',
        category: 'Regulatory',
        session: '2026â€“27',
        status: 'Verified Document',
        documentUrl: '',
        description: '',
      });
    } else if (sectionKey === 'facilities') {
      setForm({
        title: '',
        category: 'Academic',
        description: '',
        image:
          'https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80',
      });
    } else if (sectionKey === 'student-life') {
      setForm({
        title: '',
        category: 'Cultural',
        description: '',
        image:
          'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80',
      });
    } else if (sectionKey === 'alumni') {
      setForm({
        name: '',
        batch: 'B.Pharm 2024',
        role: '',
        organization: '',
        email: '',
        status: 'Featured',
        story: '',
        image:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      });
    }
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setCustomDeptMode(false);
    setCustomCatMode(false);
    if (sectionKey === 'notices') {
      setForm({
        ...item,
        bodyText: (item.body || []).join('\n\n'),
      });
    } else if (sectionKey === 'news-events') {
      setForm({
        ...item,
        excerpt: item.excerpt || item.description || '',
        content: item.content || item.description || '',
      });
    } else if (sectionKey === 'blogs') {
      setForm({
        ...item,
        authorName: item.author?.name || '',
        authorRole: item.author?.role || '',
        authorAvatar: item.author?.avatar || '',
        tagsText: (item.tags || []).join(', '),
        keyTakeaways: item.keyTakeaways || [],
        sections: (item.sections || []).map((sec) => ({
          heading: sec.heading || '',
          paragraphsText: (sec.paragraphs || []).join('\n\n'),
          quote: sec.quote || '',
          includeInToc: sec.includeInToc !== false,
          tocLabel: sec.tocLabel || '',
        })),
      });
    } else {
      setForm({ ...item });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let payload = { ...form };
      if (sectionKey === 'notices') {
        payload.body = (form.bodyText || form.summary)
          .split('\n\n')
          .map((s) => s.trim())
          .filter(Boolean);
      } else if (sectionKey === 'blogs') {
        payload.tags = (form.tagsText || '')
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);
        payload.keyTakeaways = (form.keyTakeaways || [])
          .map((t) => t.trim())
          .filter(Boolean);
        payload.sections = (form.sections || [])
          .filter((s) => s.heading?.trim())
          .map((s) => ({
            heading: s.heading.trim(),
            paragraphs: (s.paragraphsText || '')
              .split('\n\n')
              .map((p) => p.trim())
              .filter(Boolean),
            ...(s.quote?.trim() ? { quote: s.quote.trim() } : {}),
            includeInToc: s.includeInToc !== false,
            ...(s.tocLabel?.trim() ? { tocLabel: s.tocLabel.trim() } : {}),
          }));
      }
      await onSave(payload, editing?.id);
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  };

  const facultyDepartments = [
    ...new Set([
      ...(managedDepts || []).map((d) => d.name),
      ...(sectionKey === 'faculty' ? items.map((it) => it.department).filter(Boolean) : []),
    ]),
  ];

  const facilityCategories = [
    ...new Set([
      ...(managedFacCats || []).map((c) => c.name),
      ...(sectionKey === 'facilities' ? items.map((it) => it.category).filter(Boolean) : []),
    ]),
  ];

  const filtered = items.filter((it) => {
    const matchDept =
      sectionKey !== 'faculty' || deptFilter === 'All' || it.department === deptFilter;
    const matchFacCat =
      sectionKey !== 'facilities' || facCatFilter === 'All' || it.category === facCatFilter;
    const q = search.trim().toLowerCase();
    if (!q) return matchDept && matchFacCat;
    return (
      matchDept &&
      matchFacCat &&
      ((it.title || it.name || '').toLowerCase().includes(q) ||
        (it.category || it.department || '').toLowerCase().includes(q))
    );
  });

  const inputCls =
    'w-full px-3.5 py-2 rounded-lg border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald';

  return (
    <div className="space-y-5">
      {sectionKey === 'notices' || sectionKey === 'news-events' ? (
        <NoticesNewsManagerView
          sectionKey={sectionKey}
          items={items}
          onAdd={openCreate}
          onEdit={openEdit}
          onDelete={onDelete}
        />
      ) : ['blogs', 'faculty', 'photos', 'videos'].includes(sectionKey) ? (
        <MediaAcademicManagerView
          sectionKey={sectionKey}
          items={items}
          facultyDepartments={facultyDepartments}
          onManageDepartments={() => setDeptModalOpen(true)}
          onAdd={openCreate}
          onEdit={openEdit}
          onDelete={onDelete}
        />
      ) : ['downloads', 'disclosures', 'facilities', 'student-life'].includes(sectionKey) ? (
        <ResourcesCampusManagerView
          sectionKey={sectionKey}
          items={items}
          facilityCategories={facilityCategories}
          onManageCategories={() => setCatModalOpen(true)}
          onAdd={openCreate}
          onEdit={openEdit}
          onDelete={onDelete}
        />
      ) : sectionKey === 'alumni' ? (
        <AlumniManagerView
          items={items}
          onAdd={openCreate}
          onEdit={openEdit}
          onDelete={onDelete}
        />
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter records..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {sectionKey === 'faculty' && (
            <button
              type="button"
              onClick={() => setDeptModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-white text-navy text-xs font-semibold hover:border-emerald hover:text-emerald transition-colors"
            >
              <Settings2 className="w-4 h-4" />
              Manage Departments
            </button>
          )}
          {sectionKey === 'facilities' && (
            <button
              type="button"
              onClick={() => setCatModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-line bg-white text-navy text-xs font-semibold hover:border-emerald hover:text-emerald transition-colors"
            >
              <Settings2 className="w-4 h-4" />
              Manage Categories
            </button>
          )}
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add New Record
          </button>
        </div>
      </div>

      {sectionKey === 'faculty' && (
        <div className="flex flex-wrap gap-2">
          {['All', ...facultyDepartments].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDeptFilter(dept)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                deptFilter === dept
                  ? 'bg-navy text-white'
                  : 'bg-white text-ink-muted border border-line hover:text-navy'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      )}

      {sectionKey === 'facilities' && (
        <div className="flex flex-wrap gap-2">
          {['All', ...facilityCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFacCatFilter(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                facCatFilter === cat
                  ? 'bg-navy text-white'
                  : 'bg-white text-ink-muted border border-line hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
              <tr>
                <th className="p-4">Title / Name</th>
                <th className="p-4">Category / Dept</th>
                <th className="p-4">Date / Details</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-ink-muted">
                    No records found. Click &ldquo;Add New Record&rdquo; to create one.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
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
                        <div>
                          <p className="font-bold text-navy line-clamp-1">
                            {item.title || item.name}
                          </p>
                          <p className="text-xs text-ink-muted line-clamp-1">
                            {item.refNo || item.designation || item.author?.name || item.duration || ''}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald">
                        {item.type ? `${item.type.toUpperCase()} â€¢ ` : ''}
                        {item.status ? `${item.status} â€¢ ` : ''}
                        {item.category || item.department || item.batch}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-ink-muted">
                      {item.date || item.publishedAt
                        ? formatDate(item.date || item.publishedAt)
                        : item.qualification || item.category}
                    </td>
                    <td className="p-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(item)}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}

      {/* Dynamic Create / Edit Modal */}
      <AdminModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Record' : 'Create New Record'}
        maxWidth={sectionKey === 'blogs' ? 'max-w-3xl' : 'max-w-2xl'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {sectionKey === 'notices' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Notice Title *</label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date || ''}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <select
                    value={form.category || 'Academic'}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={inputCls}
                  >
                    <option value="Admission">Admission</option>
                    <option value="Examination">Examination</option>
                    <option value="Academic">Academic</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Ref No *</label>
                  <input
                    required
                    value={form.refNo || ''}
                    onChange={(e) => setForm({ ...form, refNo: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={form.summary || ''}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Full Circular Body (separate paragraphs with blank line)
                </label>
                <textarea
                  rows={4}
                  value={form.bodyText || ''}
                  onChange={(e) => setForm({ ...form, bodyText: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Attachment (PDF or Image â€” Optional)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload PDF / Image'}</span>
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      disabled={uploading}
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'attachmentUrl', true)}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={form.attachmentUrl || ''}
                    onChange={(e) => setForm({ ...form, attachmentUrl: e.target.value })}
                    placeholder="Or paste attachment URL..."
                    className={inputCls}
                  />
                </div>
                {form.attachmentUrl && (
                  <div className="mt-2 flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface border border-line text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-emerald shrink-0" />
                      <a
                        href={form.attachmentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-navy hover:text-emerald truncate underline"
                      >
                        {form.pdfLabel || form.attachmentUrl}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, attachmentUrl: '' })}
                      className="text-ink-muted hover:text-red-600"
                      title="Remove attachment"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                <input
                  type="checkbox"
                  checked={Boolean(form.isNew)}
                  onChange={(e) => setForm({ ...form, isNew: e.target.checked })}
                />
                Mark with &ldquo;New&rdquo; badge
              </label>
            </>
          )}

          {sectionKey === 'news-events' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Type *</label>
                  <select
                    value={form.type || 'news'}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className={inputCls}
                  >
                    <option value="news">News</option>
                    <option value="event">Upcoming Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Date *</label>
                  <input
                    type="date"
                    required
                    value={form.date || ''}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Title *</label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <input
                    required
                    value={form.category || ''}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Location</label>
                  <input
                    value={form.location || ''}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Image (URL or Upload Image) *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    required
                    value={form.image || ''}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Paste image URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'image', false)}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Preview"
                      className="w-20 h-14 rounded-lg object-cover border border-line"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.content || ''}
                  onChange={(e) =>
                    setForm({ ...form, content: e.target.value, excerpt: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
            </>
          )}

          {sectionKey === 'blogs' && (
            <BlogEditorFields
              form={form}
              setForm={setForm}
              inputCls={inputCls}
              uploading={uploading}
              onUploadFile={(file, field) => handleFileUpload(file, field, false)}
            />
          )}

          {sectionKey === 'faculty' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Full Name *</label>
                  <input
                    required
                    value={form.name || ''}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Designation *</label>
                  <input
                    required
                    value={form.designation || ''}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Department *</label>
                  {customDeptMode ? (
                    <div className="flex gap-2">
                      <input
                        required
                        value={form.department || ''}
                        onChange={(e) => setForm((prev) => ({ ...prev, department: e.target.value }))}
                        placeholder="Enter new department name..."
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={() => setCustomDeptMode(false)}
                        className="px-2.5 py-2 rounded-lg border border-line text-xs font-semibold text-ink-muted hover:text-navy shrink-0"
                      >
                        List
                      </button>
                    </div>
                  ) : (
                    <select
                      value={
                        facultyDepartments.includes(form.department)
                          ? form.department
                          : '__custom__'
                      }
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setCustomDeptMode(true);
                          setForm((prev) => ({ ...prev, department: '' }));
                        } else {
                          setForm((prev) => ({ ...prev, department: e.target.value }));
                        }
                      }}
                      className={inputCls}
                    >
                      {facultyDepartments.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                      <option value="__custom__">+ Add / Custom Department...</option>
                    </select>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Qualification *</label>
                  <input
                    required
                    value={form.qualification || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, qualification: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Experience *</label>
                  <input
                    required
                    value={form.experience || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, experience: e.target.value }))}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Specialization *</label>
                <input
                  required
                  value={form.specialization || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, specialization: e.target.value }))}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Photo (URL or Upload Image) *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    required
                    value={form.image || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="Paste photo URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'image', false);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Faculty preview"
                      className="w-12 h-12 rounded-xl object-cover border border-line shrink-0"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'photos' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Photo Title *</label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                <select
                  value={form.category || 'Campus'}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputCls}
                >
                  <option value="Campus">Campus</option>
                  <option value="Laboratories">Laboratories</option>
                  <option value="Events">Events</option>
                  <option value="Students">Students</option>
                  <option value="Sports">Sports</option>
                  <option value="Industrial Visits">Industrial Visits</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Image (URL or Upload Image) *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    required
                    value={form.image || ''}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="Paste image URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => handleFileUpload(e.target.files?.[0], 'image', false)}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Preview"
                      className="w-20 h-14 rounded-lg object-cover border border-line"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'videos' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Video Title *</label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <input
                    required
                    value={form.category || ''}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Duration</label>
                  <input
                    value={form.duration || ''}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Thumbnail URL *</label>
                <input
                  required
                  value={form.thumbnail || ''}
                  onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Embed Video URL *
                </label>
                <input
                  required
                  value={form.videoUrl || ''}
                  onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.description || ''}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={inputCls}
                />
              </div>
            </>
          )}

          {sectionKey === 'downloads' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Document Title *
                </label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. SIPS Institutional Prospectus 2026â€“27"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <select
                    value={form.category || 'Admissions'}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    className={inputCls}
                  >
                    <option value="Admissions">Admissions</option>
                    <option value="Academics">Academics</option>
                    <option value="Student Forms">Student Forms</option>
                    <option value="Placement">Placement</option>
                    <option value="Regulatory">Regulatory</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    File Size / Format Label
                  </label>
                  <input
                    value={form.size || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, size: e.target.value }))}
                    placeholder="e.g. 2.4 MB"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief note about this document or form..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Document File (Upload PDF / Image or Paste URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload PDF / File'}</span>
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'fileUrl', false);
                      }}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={form.fileUrl || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, fileUrl: e.target.value }))}
                    placeholder="Or paste file URL..."
                    className={inputCls}
                  />
                </div>
                {form.fileUrl && (
                  <div className="mt-2 flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface border border-line text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-emerald shrink-0" />
                      <a
                        href={form.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-navy hover:text-emerald truncate underline"
                      >
                        {form.fileUrl}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, fileUrl: '' }))}
                      className="text-ink-muted hover:text-red-600"
                      title="Remove file"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'disclosures' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Disclosure Document Title *
                </label>
                <input
                  required
                  value={form.title || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Pharmacy Council of India (PCI) Approval Letter"
                  className={inputCls}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <select
                    value={form.category || 'Regulatory'}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    className={inputCls}
                  >
                    <option value="Regulatory">Regulatory</option>
                    <option value="Affiliation">Affiliation</option>
                    <option value="Admissions">Admissions</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Finance">Finance</option>
                    <option value="General">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Session *</label>
                  <input
                    required
                    value={form.session || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, session: e.target.value }))}
                    placeholder="e.g. 2026â€“27"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Status Label *</label>
                  <input
                    required
                    value={form.status || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                    placeholder="e.g. PCI Approved"
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={form.description || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Brief summary of this regulatory disclosure..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Regulatory Document (Upload PDF / Image or Paste URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload PDF / File'}</span>
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'documentUrl', false);
                      }}
                      className="hidden"
                    />
                  </label>
                  <input
                    value={form.documentUrl || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, documentUrl: e.target.value }))}
                    placeholder="Or paste document URL..."
                    className={inputCls}
                  />
                </div>
                {form.documentUrl && (
                  <div className="mt-2 flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface border border-line text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-emerald shrink-0" />
                      <a
                        href={form.documentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-navy hover:text-emerald truncate underline"
                      >
                        {form.documentUrl}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, documentUrl: '' }))}
                      className="text-ink-muted hover:text-red-600"
                      title="Remove document"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'facilities' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Facility Title *
                  </label>
                  <input
                    required
                    value={form.title || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. Central Instrumentation Lab"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  {customCatMode ? (
                    <div className="flex gap-2">
                      <input
                        required
                        value={form.category || ''}
                        onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                        placeholder="Enter new category..."
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={() => setCustomCatMode(false)}
                        className="px-2.5 py-2 rounded-lg border border-line text-xs font-semibold text-ink-muted hover:text-navy shrink-0"
                      >
                        List
                      </button>
                    </div>
                  ) : (
                    <select
                      value={
                        facilityCategories.includes(form.category)
                          ? form.category
                          : '__custom__'
                      }
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setCustomCatMode(true);
                          setForm((prev) => ({ ...prev, category: '' }));
                        } else {
                          setForm((prev) => ({ ...prev, category: e.target.value }));
                        }
                      }}
                      className={inputCls}
                    >
                      {facilityCategories.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                      <option value="__custom__">+ Add / Custom Category...</option>
                    </select>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the facility, equipment, and student benefits..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Facility Image (URL or Upload Image) *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    required
                    value={form.image || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="Paste image URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'image', false);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Facility preview"
                      className="w-20 h-14 rounded-lg object-cover border border-line"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'student-life' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Activity / Club Title *
                  </label>
                  <input
                    required
                    value={form.title || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g. World Pharmacists Day Celebration"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
                  <select
                    value={form.category || 'Cultural'}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                    className={inputCls}
                  >
                    <option value="Cultural">Cultural</option>
                    <option value="Community">Community</option>
                    <option value="Sports">Sports</option>
                    <option value="Academic">Academic</option>
                    <option value="Clubs & NSS">Clubs &amp; NSS</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the student activity, event, or club..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Photo (URL or Upload Image) *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    required
                    value={form.image || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="Paste image URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'image', false);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Student life preview"
                      className="w-20 h-14 rounded-lg object-cover border border-line"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {sectionKey === 'alumni' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Alumni Full Name *
                  </label>
                  <input
                    required
                    value={form.name || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Aniruddha Dutta"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Batch / Passing Year *
                  </label>
                  <input
                    required
                    value={form.batch || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, batch: e.target.value }))}
                    placeholder="e.g. B.Pharm 2024"
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Current Role / Designation *
                  </label>
                  <input
                    required
                    value={form.role || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                    placeholder="e.g. Quality Assurance Officer"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Organization / Sector
                  </label>
                  <input
                    value={form.organization || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, organization: e.target.value }))}
                    placeholder="e.g. Pharmaceutical Manufacturing"
                    className={inputCls}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="alumni@example.com"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Display Status *
                  </label>
                  <select
                    value={form.status || 'Featured'}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                    className={inputCls}
                  >
                    <option value="Featured">Featured (Show on Website)</option>
                    <option value="Approved">Approved (Show on Website)</option>
                    <option value="Pending">Pending Review (Hidden)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Alumni Story / Testimonial *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.story || ''}
                  onChange={(e) => setForm((prev) => ({ ...prev, story: e.target.value }))}
                  placeholder="Share their career journey or experience at SIPS..."
                  className={inputCls}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Profile Photo (URL or Upload Image)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    value={form.image || ''}
                    onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))}
                    placeholder="Paste photo URL or upload..."
                    className={inputCls}
                  />
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-emerald/60 bg-emerald-50/50 text-emerald text-xs font-semibold cursor-pointer hover:bg-emerald-50 transition-colors shrink-0">
                    <Upload className="w-4 h-4" />
                    <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = '';
                        handleFileUpload(f, 'image', false);
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
                {form.image && (
                  <div className="mt-2 flex items-center gap-3">
                    <img
                      src={form.image}
                      alt="Alumni preview"
                      className="w-12 h-12 rounded-full object-cover border border-line shrink-0"
                    />
                    <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
                  </div>
                )}
              </div>
            </>
          )}

          <div className="pt-3 border-t border-line flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg border border-line text-xs font-semibold text-ink-muted hover:text-navy"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark disabled:opacity-60"
            >
              {saving ? 'Saving to MySQL...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Dedicated Department Dropdown Manager Modal */}
      <AdminModal
        isOpen={deptModalOpen}
        onClose={() => {
          setDeptModalOpen(false);
          setEditingDeptId(null);
        }}
        title="Manage Faculty Departments"
      >
        <div className="space-y-5">
          <form onSubmit={handleAddDepartment} className="flex gap-2">
            <input
              type="text"
              required
              value={newDeptName}
              onChange={(e) => setNewDeptName(e.target.value)}
              placeholder="New department name (e.g. Pharmaceutical Biotechnology)"
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          <div className="rounded-xl border border-line divide-y divide-line bg-surface">
            {(managedDepts || []).length === 0 ? (
              <p className="p-4 text-xs text-ink-muted text-center">No departments found.</p>
            ) : (
              (managedDepts || []).map((dept) => (
                <div key={dept.id} className="p-3 flex items-center justify-between gap-3">
                  {editingDeptId === dept.id ? (
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        value={editingDeptName}
                        onChange={(e) => setEditingDeptName(e.target.value)}
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={() => handleRenameDepartment(dept.id)}
                        className="p-2 rounded-lg bg-emerald text-white hover:bg-emerald-dark"
                        title="Save Name"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingDeptId(null)}
                        className="p-2 rounded-lg border border-line bg-white text-ink-muted"
                        title="Cancel"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-sm font-semibold text-navy">{dept.name}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDeptId(dept.id);
                            setEditingDeptName(dept.name);
                          }}
                          className="p-1.5 rounded-lg border border-line bg-white text-navy hover:bg-navy-50"
                          title="Rename Department"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteDepartment(dept.id)}
                          className="p-1.5 rounded-lg border border-line bg-white text-red-600 hover:bg-red-50"
                          title="Delete Department"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
          <p className="text-[11px] text-ink-muted">
            Renaming a department automatically updates all faculty members in that department and syncs across the website.
          </p>
        </div>
      </AdminModal>

      {/* Dedicated Facility Category Dropdown Manager Modal */}
      <AdminModal
        isOpen={catModalOpen}
        onClose={() => {
          setCatModalOpen(false);
          setEditingCatId(null);
        }}
        title="Manage Facility Categories"
      >
        <div className="space-y-5">
          <form onSubmit={handleAddFacCategory} className="flex gap-2">
            <input
              type="text"
              required
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="New category name (e.g. Sports & Wellness)"
              className={inputCls}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </form>

          <div className="rounded-xl border border-line divide-y divide-line bg-surface">
            {(managedFacCats || []).length === 0 ? (
              <p className="p-4 text-xs text-ink-muted text-center">No categories found.</p>
            ) : (
              (managedFacCats || []).map((cat) => (
                <div key={cat.id} className="p-3 flex items-center justify-between gap-3">
                  {editingCatId === cat.id ? (
                    <div className="flex-1 flex items-center gap-2">
                      <input
                        value={editingCatName}
                        onChange={(e) => setEditingCatName(e.target.value)}
                        className={inputCls}
                      />
                      <button
                        type="button"
                        onClick={() => handleRenameFacCategory(cat.id)}
                        className="p-2 rounded-lg bg-emerald text-white hover:bg-emerald-dark"
                        title="Save Name"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingCatId(null)}
                        className="p-2 rounded-lg border border-line bg-white text-ink-muted"
                        title="Cancel"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-sm font-semibold text-navy">{cat.name}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingCatId(cat.id);
                            setEditingCatName(cat.name);
                          }}
                          className="p-1.5 rounded-lg border border-line bg-white text-navy hover:bg-navy-50"
                          title="Rename Category"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFacCategory(cat.id)}
                          className="p-1.5 rounded-lg border border-line bg-white text-red-600 hover:bg-red-50"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
          <p className="text-[11px] text-ink-muted">
            Renaming a category automatically updates all facilities in that category and syncs across the Infrastructure page.
          </p>
        </div>
      </AdminModal>
    </div>
  );
}

import { Plus, Trash2, ArrowUp, ArrowDown, Upload, ListOrdered, CheckCircle2 } from 'lucide-react';

export default function BlogEditorFields({
  form,
  setForm,
  inputCls,
  uploading,
  onUploadFile,
}) {
  const keyTakeaways = form.keyTakeaways || [];
  const sections = form.sections || [];

  const updateTakeaway = (idx, val) => {
    const next = [...keyTakeaways];
    next[idx] = val;
    setForm({ ...form, keyTakeaways: next });
  };

  const addTakeaway = () => {
    setForm({ ...form, keyTakeaways: [...keyTakeaways, ''] });
  };

  const removeTakeaway = (idx) => {
    setForm({ ...form, keyTakeaways: keyTakeaways.filter((_, i) => i !== idx) });
  };

  const updateSection = (idx, patch) => {
    const next = sections.map((sec, i) => (i === idx ? { ...sec, ...patch } : sec));
    setForm({ ...form, sections: next });
  };

  const addSection = () => {
    setForm({
      ...form,
      sections: [
        ...sections,
        {
          heading: '',
          paragraphsText: '',
          quote: '',
          includeInToc: true,
          tocLabel: '',
        },
      ],
    });
  };

  const removeSection = (idx) => {
    setForm({ ...form, sections: sections.filter((_, i) => i !== idx) });
  };

  const moveSection = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[idx], next[target]] = [next[target], next[idx]];
    setForm({ ...form, sections: next });
  };

  // Live Table of Contents Preview
  const tocPreview = [
    ...(keyTakeaways.some((k) => k.trim()) ? ['Key Takeaways'] : []),
    ...sections
      .filter((s) => s.heading?.trim() && s.includeInToc !== false)
      .map((s) => s.tocLabel?.trim() || s.heading.trim()),
  ];

  return (
    <div className="space-y-6">
      {/* Basic Blog Info */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-navy mb-1">Blog Title *</label>
          <input
            required
            value={form.title || ''}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Future of Novel Drug Delivery Systems"
            className={inputCls}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Category *</label>
            <input
              required
              value={form.category || ''}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g. Pharmaceutical Research"
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Publish Date *</label>
            <input
              type="date"
              required
              value={form.publishedAt || ''}
              onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Read Time</label>
            <input
              value={form.readTime || ''}
              onChange={(e) => setForm({ ...form, readTime: e.target.value })}
              placeholder="e.g. 5 min read"
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Author Name *</label>
            <input
              required
              value={form.authorName || ''}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-navy mb-1">Author Role</label>
            <input
              value={form.authorRole || ''}
              onChange={(e) => setForm({ ...form, authorRole: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>

        {/* Cover Image URL + Upload */}
        <div>
          <label className="block text-xs font-semibold text-navy mb-1">
            Cover Image (URL or Upload Image) *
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
                  onUploadFile(f, 'image');
                }}
                className="hidden"
              />
            </label>
          </div>
          {form.image && (
            <div className="mt-2 flex items-center gap-3">
              <img
                src={form.image}
                alt="Cover preview"
                className="w-20 h-14 rounded-lg object-cover border border-line"
              />
              <span className="text-[11px] text-ink-muted truncate">{form.image}</span>
            </div>
          )}
        </div>

        {/* Author Avatar URL + Upload */}
        <div>
          <label className="block text-xs font-semibold text-navy mb-1">
            Author Avatar (URL or Upload Image)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              value={form.authorAvatar || ''}
              onChange={(e) => setForm((prev) => ({ ...prev, authorAvatar: e.target.value }))}
              placeholder="Paste avatar URL or upload..."
              className={inputCls}
            />
            <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-dashed border-navy/30 bg-surface text-navy text-xs font-semibold cursor-pointer hover:bg-navy-50 transition-colors shrink-0">
              <Upload className="w-4 h-4" />
              <span>{uploading ? 'Uploading...' : 'Upload Avatar'}</span>
              <input
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  e.target.value = '';
                  onUploadFile(f, 'authorAvatar');
                }}
                className="hidden"
              />
            </label>
          </div>
          {form.authorAvatar && (
            <div className="mt-2 flex items-center gap-3">
              <img
                src={form.authorAvatar}
                alt="Author avatar preview"
                className="w-10 h-10 rounded-full object-cover border border-line shrink-0"
              />
              <span className="text-[11px] text-ink-muted truncate">{form.authorAvatar}</span>
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy mb-1">Excerpt / Summary *</label>
          <textarea
            required
            rows={2}
            value={form.excerpt || ''}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy mb-1">
            Tags (comma separated)
          </label>
          <input
            value={form.tagsText || ''}
            onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
            placeholder="e.g. NDDS, Pharmaceutics, QbD"
            className={inputCls}
          />
        </div>
      </div>

      {/* Dynamic Key Takeaways Builder */}
      <div className="rounded-xl border border-line bg-surface p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Key Takeaways Points
            </h4>
          </div>
          <button
            type="button"
            onClick={addTakeaway}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Point
          </button>
        </div>

        {keyTakeaways.length === 0 ? (
          <p className="text-xs text-ink-muted">
            No key takeaways yet. Click &ldquo;Add Point&rdquo; to highlight key insights.
          </p>
        ) : (
          <div className="space-y-2">
            {keyTakeaways.map((point, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-emerald w-5 text-center">{idx + 1}.</span>
                <input
                  value={point}
                  onChange={(e) => updateTakeaway(idx, e.target.value)}
                  placeholder={`Key takeaway #${idx + 1}...`}
                  className={inputCls}
                />
                <button
                  type="button"
                  onClick={() => removeTakeaway(idx)}
                  aria-label="Remove takeaway"
                  className="p-2 rounded-lg border border-line bg-white text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic Sections + Table of Contents Manager */}
      <div className="rounded-xl border border-line bg-surface p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
              Article Sections &amp; Headings
            </h4>
            <p className="text-[11px] text-ink-muted">
              Add dynamic headings, multi-paragraph content, pull quotes, and configure Table of Contents visibility.
            </p>
          </div>
          <button
            type="button"
            onClick={addSection}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-emerald transition-colors shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Section
          </button>
        </div>

        <div className="space-y-4">
          {sections.map((sec, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-line bg-white p-4 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-line">
                <span className="text-xs font-bold text-emerald">Section {idx + 1}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveSection(idx, -1)}
                    disabled={idx === 0}
                    title="Move Up"
                    className="p-1.5 rounded border border-line text-navy hover:bg-surface disabled:opacity-40"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSection(idx, 1)}
                    disabled={idx === sections.length - 1}
                    title="Move Down"
                    className="p-1.5 rounded border border-line text-navy hover:bg-surface disabled:opacity-40"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSection(idx)}
                    disabled={sections.length <= 1}
                    title="Remove Section"
                    className="p-1.5 rounded border border-line text-red-600 hover:bg-red-50 disabled:opacity-40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Section Heading *
                </label>
                <input
                  required
                  value={sec.heading || ''}
                  onChange={(e) => updateSection(idx, { heading: e.target.value })}
                  placeholder="e.g. Beyond Conventional Dosage Forms"
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Paragraphs (separate multiple paragraphs with a blank line) *
                </label>
                <textarea
                  required
                  rows={3}
                  value={sec.paragraphsText || ''}
                  onChange={(e) => updateSection(idx, { paragraphsText: e.target.value })}
                  placeholder="Write paragraph 1...&#10;&#10;Write paragraph 2..."
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Optional Pull Quote
                </label>
                <input
                  value={sec.quote || ''}
                  onChange={(e) => updateSection(idx, { quote: e.target.value })}
                  placeholder="Optional highlighted quote for this section..."
                  className={inputCls}
                />
              </div>

              {/* TOC Controls for this section */}
              <div className="pt-2 border-t border-line/70 grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sec.includeInToc !== false}
                    onChange={(e) => updateSection(idx, { includeInToc: e.target.checked })}
                    className="rounded border-line text-emerald focus:ring-emerald"
                  />
                  <span>Include in Table of Contents</span>
                </label>

                {sec.includeInToc !== false && (
                  <input
                    value={sec.tocLabel || ''}
                    onChange={(e) => updateSection(idx, { tocLabel: e.target.value })}
                    placeholder="Custom TOC label (optional)"
                    className={inputCls}
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Live Table of Contents Preview */}
        <div className="rounded-xl border border-emerald/30 bg-white p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-navy">
            <ListOrdered className="w-4 h-4 text-emerald" />
            <span>Live Table of Contents Preview ({tocPreview.length} items)</span>
          </div>
          {tocPreview.length === 0 ? (
            <p className="text-xs text-ink-muted">
              Add Key Takeaways or Section Headings above to populate the Table of Contents.
            </p>
          ) : (
            <ol className="space-y-1 text-xs text-ink-muted pl-1">
              {tocPreview.map((label, i) => (
                <li key={`${label}-${i}`} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-emerald-50 text-emerald font-bold text-[10px] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="font-medium text-navy">{label}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

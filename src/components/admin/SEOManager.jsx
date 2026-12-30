import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Globe,
  Search,
  Plus,
  Pencil,
  Trash2,
  Code2,
  FileCode2,
  Activity,
  CheckCircle2,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Save,
  RotateCcw,
  FileText,
  Braces,
} from 'lucide-react';
import AdminModal from './AdminModal';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/DataContext';
import { useToast } from '../common/ToastContext';

const SCHEMA_TEMPLATES = {
  EducationalOrganization: {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Singur Institute of Pharmaceutical Sciences',
    alternateName: 'SIPS',
    url: 'https://singurpharmacy.edu.in',
    email: 'info@singurpharmacy.edu.in',
    telephone: '+91 33 2630 0145',
  },
  Course: {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Bachelor of Pharmacy (B.Pharm)',
    description: '4-year undergraduate degree program in Pharmaceutical Sciences.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Singur Institute of Pharmaceutical Sciences',
      sameAs: 'https://singurpharmacy.edu.in',
    },
  },
  FAQPage: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What courses are offered at SIPS?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'SIPS offers D.Pharm (2 Years), B.Pharm (4 Years), and M.Pharm (2 Years) programs.',
        },
      },
    ],
  },
  Article: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Pharmaceutical Education & Research at SIPS',
    author: {
      '@type': 'Organization',
      name: 'Singur Institute of Pharmaceutical Sciences',
    },
  },
  LocalBusiness: {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: 'Singur Institute of Pharmaceutical Sciences',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'NH-19, Singur',
      addressLocality: 'Hooghly',
      addressRegion: 'West Bengal',
      postalCode: '712409',
      addressCountry: 'IN',
    },
  },
};

export default function SEOManager() {
  const { authFetch } = useAuth();
  const { refreshData } = useSiteData();
  const { addToast } = useToast();

  const [subTab, setSubTab] = useState('pages'); // 'pages' | 'tracking' | 'schemas' | 'files'
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [pages, setPages] = useState([]);
  const [schemas, setSchemas] = useState([]);
  const [settings, setSettings] = useState({
    gaId: '',
    gtmId: '',
    metaPixelId: '',
    customHeadCode: '',
    customBodyCode: '',
    robotsTxt: '',
    sitemapXml: '',
    llmsTxt: '',
  });

  // Page Meta Filters & Modal
  const [pageSearch, setPageSearch] = useState('');
  const [robotsFilter, setRobotsFilter] = useState('All');
  const [pageModalOpen, setPageModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [pageForm, setPageForm] = useState({});

  // Schema Filters & Modal
  const [schemaSearch, setSchemaSearch] = useState('');
  const [scopeFilter, setScopeFilter] = useState('All');
  const [schemaModalOpen, setSchemaModalOpen] = useState(false);
  const [editingSchema, setEditingSchema] = useState(null);
  const [schemaForm, setSchemaForm] = useState({});
  const [jsonError, setJsonError] = useState('');

  const loadSeoData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await authFetch('/api/admin/seo');
      setPages(data.pages || []);
      setSchemas(data.schemas || []);
      if (data.settings) {
        setSettings((prev) => ({ ...prev, ...data.settings }));
      }
    } catch (err) {
      addToast(err.message || 'Failed to load SEO settings', 'error');
    } finally {
      setLoading(false);
    }
  }, [authFetch, addToast]);

  const notifyFrontendSync = useCallback(async () => {
    try {
      localStorage.setItem('sips_data_updated', String(Date.now()));
    } catch {
      // Ignore storage quota issues
    }
    await Promise.all([loadSeoData(), refreshData()]);
  }, [loadSeoData, refreshData]);

  useEffect(() => {
    loadSeoData();
  }, [loadSeoData]);

  // Filtered Pages
  const filteredPages = useMemo(() => {
    const q = pageSearch.trim().toLowerCase();
    return pages.filter((p) => {
      if (robotsFilter === 'index' && (p.robotsDirective || '').includes('noindex')) return false;
      if (robotsFilter === 'noindex' && !(p.robotsDirective || '').includes('noindex')) return false;
      if (!q) return true;
      return [p.pageName, p.pagePath, p.metaTitle, p.metaDescription, p.metaKeywords]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [pages, pageSearch, robotsFilter]);

  // Filtered Schemas
  const filteredSchemas = useMemo(() => {
    const q = schemaSearch.trim().toLowerCase();
    return schemas.filter((s) => {
      if (scopeFilter !== 'All' && s.scope !== scopeFilter) return false;
      if (!q) return true;
      return [s.name, s.schemaType, s.pagePath, s.jsonLd]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [schemas, schemaSearch, scopeFilter]);

  // KPI metrics
  const trackingCount = [
    settings.gaId,
    settings.gtmId,
    settings.metaPixelId,
    settings.customHeadCode || settings.customBodyCode,
  ].filter((v) => Boolean(v && String(v).trim())).length;

  const activeSchemasCount = schemas.filter((s) => s.isActive).length;

  // Page Meta Handlers
  const openAddPage = () => {
    setEditingPage(null);
    setPageForm({
      pageName: '',
      pagePath: '/',
      metaTitle: '',
      metaDescription: '',
      metaKeywords: '',
      ogImage: '',
      robotsDirective: 'index, follow',
      canonicalUrl: '',
    });
    setPageModalOpen(true);
  };

  const openEditPage = (p) => {
    setEditingPage(p);
    setPageForm({ ...p });
    setPageModalOpen(true);
  };

  const handleSavePage = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingPage) {
        await authFetch(`/api/admin/seo/pages/${editingPage.id}`, {
          method: 'PUT',
          body: JSON.stringify(pageForm),
        });
        addToast('Page SEO meta tags updated & synced!', 'success');
      } else {
        await authFetch('/api/admin/seo/pages', {
          method: 'POST',
          body: JSON.stringify(pageForm),
        });
        addToast('New page SEO route added & synced!', 'success');
      }
      setPageModalOpen(false);
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Failed to save page SEO', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePage = async (id) => {
    if (!window.confirm('Delete this page SEO configuration?')) return;
    try {
      await authFetch(`/api/admin/seo/pages/${id}`, { method: 'DELETE' });
      addToast('Page SEO deleted', 'success');
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Delete failed', 'error');
    }
  };

  // Schema Handlers
  const openAddSchema = () => {
    setEditingSchema(null);
    setJsonError('');
    setSchemaForm({
      name: '',
      schemaType: 'EducationalOrganization',
      scope: 'global',
      pagePath: '/',
      jsonLd: JSON.stringify(SCHEMA_TEMPLATES.EducationalOrganization, null, 2),
      isActive: true,
    });
    setSchemaModalOpen(true);
  };

  const openEditSchema = (s) => {
    setEditingSchema(s);
    setJsonError('');
    setSchemaForm({ ...s });
    setSchemaModalOpen(true);
  };

  const formatSchemaJson = () => {
    try {
      const parsed = JSON.parse(schemaForm.jsonLd || '{}');
      setSchemaForm((prev) => ({ ...prev, jsonLd: JSON.stringify(parsed, null, 2) }));
      setJsonError('');
    } catch (err) {
      setJsonError(`Invalid JSON: ${err.message}`);
    }
  };

  const applySchemaTemplate = (typeKey) => {
    const tpl = SCHEMA_TEMPLATES[typeKey];
    if (!tpl) return;
    setSchemaForm((prev) => ({
      ...prev,
      schemaType: typeKey,
      name: prev.name || `${typeKey} Schema`,
      jsonLd: JSON.stringify(tpl, null, 2),
    }));
    setJsonError('');
  };

  const handleSaveSchema = async (e) => {
    e.preventDefault();
    try {
      JSON.parse(schemaForm.jsonLd);
      setJsonError('');
    } catch (err) {
      setJsonError(`Invalid JSON-LD: ${err.message}`);
      return;
    }

    setSaving(true);
    try {
      if (editingSchema) {
        await authFetch(`/api/admin/seo/schemas/${editingSchema.id}`, {
          method: 'PUT',
          body: JSON.stringify(schemaForm),
        });
        addToast('JSON-LD Schema updated & synced!', 'success');
      } else {
        await authFetch('/api/admin/seo/schemas', {
          method: 'POST',
          body: JSON.stringify(schemaForm),
        });
        addToast('JSON-LD Schema added & synced!', 'success');
      }
      setSchemaModalOpen(false);
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Failed to save schema', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSchema = async (schema) => {
    try {
      await authFetch(`/api/admin/seo/schemas/${schema.id}`, {
        method: 'PUT',
        body: JSON.stringify({ ...schema, isActive: !schema.isActive }),
      });
      addToast(`Schema ${!schema.isActive ? 'activated' : 'paused'}`, 'success');
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Update failed', 'error');
    }
  };

  const handleDeleteSchema = async (id) => {
    if (!window.confirm('Delete this JSON-LD schema?')) return;
    try {
      await authFetch(`/api/admin/seo/schemas/${id}`, { method: 'DELETE' });
      addToast('Schema deleted', 'success');
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Delete failed', 'error');
    }
  };

  // Save Tracking or Technical Files
  const handleSaveSettings = async (subsetLabel) => {
    setSaving(true);
    try {
      await authFetch('/api/admin/seo/settings', {
        method: 'PUT',
        body: JSON.stringify(settings),
      });
      addToast(`${subsetLabel} saved & synced across website!`, 'success');
      await notifyFrontendSync();
    } catch (err) {
      addToast(err.message || 'Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerateSitemap = async () => {
    setSaving(true);
    try {
      const data = await authFetch('/api/admin/seo/generate-sitemap', {
        method: 'POST',
        body: JSON.stringify({ baseUrl: 'https://singurpharmacy.edu.in' }),
      });
      if (data.sitemapXml) {
        setSettings((prev) => ({ ...prev, sitemapXml: data.sitemapXml }));
        addToast(`Generated sitemap.xml with ${data.totalUrls} URLs! Click Save to publish.`, 'success');
      }
    } catch (err) {
      addToast(err.message || 'Failed to generate sitemap', 'error');
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald';

  return (
    <div className="space-y-6">
      {/* Top KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Pages Configured',
            value: pages.length,
            icon: Globe,
            tone: 'bg-navy-50 text-navy border-t-navy',
          },
          {
            label: 'Active Schemas',
            value: `${activeSchemasCount} / ${schemas.length}`,
            icon: Braces,
            tone: 'bg-emerald-50 text-emerald border-t-emerald',
          },
          {
            label: 'Tracking & Scripts',
            value: `${trackingCount} / 4`,
            icon: Activity,
            tone: 'bg-gold-50 text-gold-dark border-t-gold',
          },
          {
            label: 'Technical Files',
            value: '3 Active',
            icon: FileCode2,
            tone: 'bg-slate-100 text-navy border-t-navy-light',
          },
        ].map((st) => {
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

      {/* SEO Manager Navigation Tabs */}
      <div className="bg-white rounded-2xl border border-line p-2 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'pages', label: 'Page Meta Tags', icon: Globe },
            { id: 'tracking', label: 'Analytics & Custom Code', icon: Code2 },
            { id: 'schemas', label: 'JSON-LD Schemas', icon: Braces },
            { id: 'files', label: 'Sitemap, llms.txt & robots.txt', icon: FileCode2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  active
                    ? 'bg-navy text-white shadow-sm'
                    : 'text-ink-muted hover:text-navy hover:bg-surface'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={loadSeoData}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy hover:bg-white"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Reload SEO
        </button>
      </div>

      {/* TAB 1: PAGE-WISE META TAGS */}
      {subTab === 'pages' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-line p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 min-w-0">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pageSearch}
                  onChange={(e) => setPageSearch(e.target.value)}
                  placeholder="Search page name, URL path, meta title, keywords..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
                />
              </div>

              <select
                value={robotsFilter}
                onChange={(e) => setRobotsFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald"
              >
                <option value="All">All Indexing</option>
                <option value="index">Indexed Only</option>
                <option value="noindex">NoIndex Only</option>
              </select>

              {(pageSearch || robotsFilter !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setPageSearch('');
                    setRobotsFilter('All');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={openAddPage}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add Page Route
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-line overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-surface border-b border-line text-[11px] uppercase tracking-wider text-ink-muted">
                  <tr>
                    <th className="p-4">Page &amp; Path</th>
                    <th className="p-4">Meta Title &amp; Description</th>
                    <th className="p-4">Meta Keywords</th>
                    <th className="p-4">Robots</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {filteredPages.map((p) => (
                    <tr key={p.id} className="hover:bg-surface/60">
                      <td className="p-4 align-top">
                        <p className="font-bold text-navy">{p.pageName}</p>
                        <span className="inline-block text-xs font-mono text-emerald mt-0.5">
                          {p.pagePath}
                        </span>
                      </td>
                      <td className="p-4 align-top max-w-md">
                        <p className="font-semibold text-navy text-xs line-clamp-1">
                          {p.metaTitle || <span className="text-ink-muted italic">Not set</span>}
                        </p>
                        <p className="text-xs text-ink-muted line-clamp-2 mt-1">
                          {p.metaDescription || <span className="italic">No description</span>}
                        </p>
                      </td>
                      <td className="p-4 align-top max-w-xs">
                        <p className="text-xs text-ink-muted line-clamp-2">
                          {p.metaKeywords || '—'}
                        </p>
                      </td>
                      <td className="p-4 align-top">
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                            (p.robotsDirective || '').includes('noindex')
                              ? 'bg-red-50 text-red-700 border-red-200'
                              : 'bg-emerald-50 text-emerald border-emerald/30'
                          }`}
                        >
                          {p.robotsDirective || 'index, follow'}
                        </span>
                      </td>
                      <td className="p-4 align-top text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditPage(p)}
                            title="Edit Meta Tags"
                            className="p-2 rounded-lg border border-line text-navy hover:bg-navy-50"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeletePage(p.id)}
                            title="Delete Route"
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
        </div>
      )}

      {/* TAB 2: TRACKING & CUSTOM SCRIPTS */}
      {subTab === 'tracking' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Google Analytics */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-navy text-sm">Google Analytics (GA4)</h3>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    settings.gaId ? 'bg-emerald-50 text-emerald' : 'bg-surface text-ink-muted'
                  }`}
                >
                  {settings.gaId ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                Enter your GA4 Measurement ID to automatically inject `gtag.js` across all public pages.
              </p>
              <input
                type="text"
                value={settings.gaId || ''}
                onChange={(e) => setSettings({ ...settings, gaId: e.target.value })}
                placeholder="e.g. G-XXXXXXXXXX"
                className={inputCls}
              />
            </div>

            {/* Google Tag Manager */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-navy text-sm">Google Tag Manager</h3>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    settings.gtmId ? 'bg-emerald-50 text-emerald' : 'bg-surface text-ink-muted'
                  }`}
                >
                  {settings.gtmId ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                Enter your GTM Container ID to load Google Tag Manager in the document head.
              </p>
              <input
                type="text"
                value={settings.gtmId || ''}
                onChange={(e) => setSettings({ ...settings, gtmId: e.target.value })}
                placeholder="e.g. GTM-XXXXXXX"
                className={inputCls}
              />
            </div>

            {/* Meta Pixel */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-navy text-sm">Meta (Facebook) Pixel</h3>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    settings.metaPixelId
                      ? 'bg-emerald-50 text-emerald'
                      : 'bg-surface text-ink-muted'
                  }`}
                >
                  {settings.metaPixelId ? 'Active' : 'Inactive'}
                </span>
              </div>
              <p className="text-xs text-ink-muted">
                Enter your Meta Pixel ID to track PageView events on the public website.
              </p>
              <input
                type="text"
                value={settings.metaPixelId || ''}
                onChange={(e) => setSettings({ ...settings, metaPixelId: e.target.value })}
                placeholder="e.g. 123456789012345"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Custom Head Code */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div>
                <h3 className="font-bold text-navy text-sm">Custom &lt;head&gt; Code</h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Paste Search Console verification `&lt;meta&gt;` tags, Clarity, or custom `&lt;script&gt;` tags for `&lt;head&gt;`.
                </p>
              </div>
              <textarea
                rows={7}
                value={settings.customHeadCode || ''}
                onChange={(e) => setSettings({ ...settings, customHeadCode: e.target.value })}
                placeholder='<meta name="google-site-verification" content="..." />'
                className={`${inputCls} font-mono text-xs`}
              />
            </div>

            {/* Custom Body Code */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div>
                <h3 className="font-bold text-navy text-sm">Custom &lt;body&gt; Code</h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Paste chat widgets, noscript fallbacks, or footer tracking scripts appended to `&lt;body&gt;`.
                </p>
              </div>
              <textarea
                rows={7}
                value={settings.customBodyCode || ''}
                onChange={(e) => setSettings({ ...settings, customBodyCode: e.target.value })}
                placeholder="<!-- Custom body scripts -->"
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveSettings('Tracking & custom scripts')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark shadow-sm disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Tracking & Custom Scripts'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: MULTIPLE JSON-LD SCHEMAS (GLOBAL & PAGE-WISE) */}
      {subTab === 'schemas' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-line p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 flex-1 min-w-0">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={schemaSearch}
                  onChange={(e) => setSchemaSearch(e.target.value)}
                  placeholder="Search schema name, @type, or page path..."
                  className="w-full pl-10 pr-4 py-2 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
                />
              </div>

              <select
                value={scopeFilter}
                onChange={(e) => setScopeFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-line bg-surface text-xs font-semibold text-navy focus:bg-white focus:outline-none focus:border-emerald"
              >
                <option value="All">All Scopes</option>
                <option value="global">Global (Entire Website)</option>
                <option value="page">Page-wise</option>
              </select>
            </div>

            <button
              type="button"
              onClick={openAddSchema}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              Add JSON-LD Schema
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredSchemas.map((sc) => (
              <div
                key={sc.id}
                className="bg-white rounded-2xl border border-line p-5 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                            sc.scope === 'global'
                              ? 'bg-navy text-white'
                              : 'bg-gold-50 text-gold-dark border border-gold/40'
                          }`}
                        >
                          {sc.scope === 'global' ? 'Global Website' : `Page: ${sc.pagePath}`}
                        </span>
                        <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald">
                          {sc.schemaType}
                        </span>
                      </div>
                      <h4 className="font-bold text-navy text-base">{sc.name}</h4>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleSchema(sc)}
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
                        sc.isActive
                          ? 'bg-emerald-50 text-emerald border-emerald/30'
                          : 'bg-surface text-ink-muted border-line'
                      }`}
                    >
                      {sc.isActive ? 'Active' : 'Paused'}
                    </button>
                  </div>

                  <pre className="mt-3 p-3 rounded-xl bg-surface border border-line text-[11px] font-mono text-navy overflow-x-auto max-h-36">
                    {sc.jsonLd}
                  </pre>
                </div>

                <div className="pt-3 border-t border-line flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditSchema(sc)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line text-xs font-semibold text-navy hover:bg-navy-50"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSchema(sc.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SITEMAP.XML, LLMS.TXT & ROBOTS.TXT */}
      {subTab === 'files' && (
        <div className="space-y-6">
          {/* Sitemap.xml */}
          <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-emerald" />
                  sitemap.xml
                </h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  Served dynamically at `/sitemap.xml`. Auto-generate from all indexed pages, blogs, and notices.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleGenerateSitemap}
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy text-white text-xs font-semibold hover:bg-navy-light"
                >
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  Auto-Generate Sitemap
                </button>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-line text-xs font-semibold text-navy hover:text-emerald"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Preview
                </a>
              </div>
            </div>
            <textarea
              rows={9}
              value={settings.sitemapXml || ''}
              onChange={(e) => setSettings({ ...settings, sitemapXml: e.target.value })}
              className={`${inputCls} font-mono text-xs`}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* llms.txt */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald" />
                    llms.txt
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">
                    AI/LLM discovery guide served at `/llms.txt`.
                  </p>
                </div>
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-line text-xs font-semibold text-navy hover:text-emerald"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Preview
                </a>
              </div>
              <textarea
                rows={9}
                value={settings.llmsTxt || ''}
                onChange={(e) => setSettings({ ...settings, llmsTxt: e.target.value })}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>

            {/* robots.txt */}
            <div className="bg-white rounded-2xl border border-line p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-bold text-navy text-sm flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald" />
                    robots.txt
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Crawler directives served dynamically at `/robots.txt`.
                  </p>
                </div>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-line text-xs font-semibold text-navy hover:text-emerald"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Preview
                </a>
              </div>
              <textarea
                rows={9}
                value={settings.robotsTxt || ''}
                onChange={(e) => setSettings({ ...settings, robotsTxt: e.target.value })}
                className={`${inputCls} font-mono text-xs`}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSaveSettings('Technical SEO files')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark shadow-sm disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Sitemap, llms.txt & robots.txt'}
            </button>
          </div>
        </div>
      )}

      {/* PAGE META EDIT / CREATE MODAL */}
      <AdminModal
        isOpen={pageModalOpen}
        onClose={() => setPageModalOpen(false)}
        title={editingPage ? `Edit SEO: ${editingPage.pageName}` : 'Add New Page SEO Route'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSavePage} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Page Name *</label>
              <input
                required
                value={pageForm.pageName || ''}
                onChange={(e) => setPageForm({ ...pageForm, pageName: e.target.value })}
                placeholder="e.g. About Us"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Route Path *</label>
              <input
                required
                value={pageForm.pagePath || ''}
                onChange={(e) => setPageForm({ ...pageForm, pagePath: e.target.value })}
                placeholder="e.g. /about"
                className={`${inputCls} font-mono`}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-navy">Meta Title *</label>
              <span className="text-[11px] text-ink-muted">
                {(pageForm.metaTitle || '').length} / 60 chars
              </span>
            </div>
            <input
              required
              value={pageForm.metaTitle || ''}
              onChange={(e) => setPageForm({ ...pageForm, metaTitle: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-navy">Meta Description *</label>
              <span className="text-[11px] text-ink-muted">
                {(pageForm.metaDescription || '').length} / 160 chars
              </span>
            </div>
            <textarea
              required
              rows={3}
              value={pageForm.metaDescription || ''}
              onChange={(e) => setPageForm({ ...pageForm, metaDescription: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">
              Meta Keywords (comma-separated)
            </label>
            <input
              value={pageForm.metaKeywords || ''}
              onChange={(e) => setPageForm({ ...pageForm, metaKeywords: e.target.value })}
              placeholder="B.Pharm, D.Pharm, Singur Pharmacy College"
              className={inputCls}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Robots Directive</label>
              <select
                value={pageForm.robotsDirective || 'index, follow'}
                onChange={(e) => setPageForm({ ...pageForm, robotsDirective: e.target.value })}
                className={inputCls}
              >
                <option value="index, follow">index, follow</option>
                <option value="noindex, follow">noindex, follow</option>
                <option value="noindex, nofollow">noindex, nofollow</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">
                Canonical URL (Optional)
              </label>
              <input
                value={pageForm.canonicalUrl || ''}
                onChange={(e) => setPageForm({ ...pageForm, canonicalUrl: e.target.value })}
                placeholder="https://singurpharmacy.edu.in/..."
                className={inputCls}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy mb-1">
              Open Graph Image URL (Optional)
            </label>
            <input
              value={pageForm.ogImage || ''}
              onChange={(e) => setPageForm({ ...pageForm, ogImage: e.target.value })}
              placeholder="https://..."
              className={inputCls}
            />
          </div>

          {/* Live Google SERP Preview */}
          <div className="p-4 rounded-xl bg-surface border border-line space-y-1">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-muted">
              Google Search Preview
            </span>
            <p className="text-xs text-emerald truncate">
              https://singurpharmacy.edu.in{pageForm.pagePath || '/'}
            </p>
            <p className="text-sm font-bold text-navy line-clamp-1">
              {pageForm.metaTitle || 'Page Meta Title'}
            </p>
            <p className="text-xs text-ink-muted line-clamp-2">
              {pageForm.metaDescription || 'Meta description preview will appear here...'}
            </p>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPageModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-line text-xs font-semibold text-navy"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Meta Tags'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* JSON-LD SCHEMA MODAL */}
      <AdminModal
        isOpen={schemaModalOpen}
        onClose={() => setSchemaModalOpen(false)}
        title={editingSchema ? 'Edit JSON-LD Schema' : 'Add JSON-LD Schema'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSaveSchema} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Schema Name *</label>
              <input
                required
                value={schemaForm.name || ''}
                onChange={(e) => setSchemaForm({ ...schemaForm, name: e.target.value })}
                placeholder="e.g. B.Pharm Course Schema"
                className={inputCls}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Schema Type *</label>
              <input
                required
                value={schemaForm.schemaType || ''}
                onChange={(e) => setSchemaForm({ ...schemaForm, schemaType: e.target.value })}
                placeholder="e.g. Course, FAQPage, Article"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-navy mb-1">Scope *</label>
              <select
                value={schemaForm.scope || 'global'}
                onChange={(e) => setSchemaForm({ ...schemaForm, scope: e.target.value })}
                className={inputCls}
              >
                <option value="global">Global (Entire Website)</option>
                <option value="page">Page-wise (Specific Route)</option>
              </select>
            </div>

            {schemaForm.scope === 'page' && (
              <div>
                <label className="block text-xs font-semibold text-navy mb-1">
                  Target Page Path *
                </label>
                <select
                  value={schemaForm.pagePath || '/'}
                  onChange={(e) => setSchemaForm({ ...schemaForm, pagePath: e.target.value })}
                  className={inputCls}
                >
                  {pages.map((p) => (
                    <option key={p.id} value={p.pagePath}>
                      {p.pageName} ({p.pagePath})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Preset Templates */}
          <div>
            <span className="block text-[11px] font-bold uppercase text-ink-muted mb-1.5">
              Load Preset Template:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(SCHEMA_TEMPLATES).map((tplKey) => (
                <button
                  key={tplKey}
                  type="button"
                  onClick={() => applySchemaTemplate(tplKey)}
                  className="px-2.5 py-1 rounded-lg border border-line bg-surface text-xs font-semibold text-navy hover:border-emerald hover:text-emerald"
                >
                  {tplKey}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-navy">JSON-LD Payload *</label>
              <button
                type="button"
                onClick={formatSchemaJson}
                className="text-[11px] font-bold text-emerald hover:underline"
              >
                Validate &amp; Format JSON
              </button>
            </div>
            <textarea
              required
              rows={9}
              value={schemaForm.jsonLd || ''}
              onChange={(e) => {
                setSchemaForm({ ...schemaForm, jsonLd: e.target.value });
                setJsonError('');
              }}
              className={`${inputCls} font-mono text-xs`}
            />
            {jsonError && <p className="text-xs text-red-600 mt-1 font-medium">{jsonError}</p>}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
            <input
              type="checkbox"
              checked={schemaForm.isActive !== false}
              onChange={(e) => setSchemaForm({ ...schemaForm, isActive: e.target.checked })}
            />
            Active (inject into frontend &lt;head&gt;)
          </label>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSchemaModalOpen(false)}
              className="px-4 py-2 rounded-xl border border-line text-xs font-semibold text-navy"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Schema'}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}

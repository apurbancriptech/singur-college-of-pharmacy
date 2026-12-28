import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Bell,
  Newspaper,
  BookOpen,
  Users,
  Image as ImageIcon,
  Video,
  GraduationCap,
  MessageSquare,
  LogOut,
  ExternalLink,
  Database,
  Menu,
  X,
  RefreshCw,
  FileDown,
  FileCheck2,
  Building2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import SEO from '../../components/common/SEO';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/DataContext';
import { useToast } from '../../components/common/ToastContext';
import ContentManager from '../../components/admin/ContentManager';
import SubmissionsManager from '../../components/admin/SubmissionsManager';

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'news-events', label: 'News & Events', icon: Newspaper },
  { id: 'blogs', label: 'Blogs', icon: BookOpen },
  { id: 'faculty', label: 'Faculty', icon: Users },
  { id: 'photos', label: 'Photo Gallery', icon: ImageIcon },
  { id: 'videos', label: 'Video Gallery', icon: Video },
  { id: 'downloads', label: 'Download Centre', icon: FileDown },
  { id: 'disclosures', label: 'Mandatory Disclosure', icon: FileCheck2 },
  { id: 'facilities', label: 'Facilities', icon: Building2 },
  { id: 'student-life', label: 'Student Life', icon: Sparkles },
  { id: 'alumni', label: 'Alumni Connect', icon: UserCheck },
  { id: 'admissions', label: 'Admissions', icon: GraduationCap },
  { id: 'contacts', label: 'Contact Enquiries', icon: MessageSquare },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [admissions, setAdmissions] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [adminAlumni, setAdminAlumni] = useState([]);
  const [syncing, setSyncing] = useState(false);

  const { user, logout, authFetch } = useAuth();
  const {
    notices,
    news,
    events,
    blogs,
    faculty,
    photos,
    videos,
    downloads,
    disclosures,
    facilities,
    studentLife,
    alumni: publicAlumni,
    dbConnected,
    refreshData,
  } = useSiteData();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const loadSubmissions = useCallback(async () => {
    const results = await Promise.allSettled([
      authFetch('/api/admin/admissions'),
      authFetch('/api/admin/contacts'),
      authFetch('/api/admin/alumni'),
    ]);
    if (results[0].status === 'fulfilled') {
      setAdmissions(results[0].value.admissions || []);
    }
    if (results[1].status === 'fulfilled') {
      setContacts(results[1].value.contacts || []);
    }
    if (results[2].status === 'fulfilled') {
      setAdminAlumni(results[2].value.alumni || []);
    }
  }, [authFetch]);

  useEffect(() => {
    loadSubmissions();
  }, [loadSubmissions]);

  useEffect(() => {
    if (activeTab === 'admissions' || activeTab === 'contacts' || activeTab === 'alumni') {
      loadSubmissions();
    }
  }, [activeTab, loadSubmissions]);

  const handleManualSync = async () => {
    setSyncing(true);
    await Promise.all([refreshData(), loadSubmissions()]);
    setSyncing(false);
    addToast('Synced all data with MySQL database', 'success');
  };

  const handleLogout = () => {
    logout();
    addToast('Signed out from Admin Panel', 'info');
    navigate('/admin/login');
  };

  // Generic CRUD Save & Delete handlers that keep the entire site synced
  const handleSaveContent = async (endpoint, payload, editId) => {
    try {
      if (editId) {
        await authFetch(`/api/admin/${endpoint}/${editId}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        addToast('Record updated & synced across website!', 'success');
      } else {
        await authFetch(`/api/admin/${endpoint}`, {
          method: 'POST',
          body: JSON.stringify(payload),
        });
        addToast('New record published & synced across website!', 'success');
      }
      await Promise.all([refreshData(), loadSubmissions()]);
    } catch (err) {
      addToast(err.message || 'Operation failed', 'error');
      throw err;
    }
  };

  const handleDeleteContent = async (endpoint, id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      await authFetch(`/api/admin/${endpoint}/${id}`, { method: 'DELETE' });
      addToast('Record deleted & website synced!', 'success');
      await Promise.all([refreshData(), loadSubmissions()]);
    } catch (err) {
      addToast(err.message || 'Delete failed', 'error');
    }
  };

  const handleSubmissionStatus = async (type, id, status) => {
    try {
      await authFetch(`/api/admin/${type}/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      addToast(`Status updated to ${status}`, 'success');
      await loadSubmissions();
    } catch (err) {
      addToast(err.message || 'Update failed', 'error');
    }
  };

  const handleSubmissionDelete = async (type, id) => {
    if (!window.confirm('Delete this submission permanently?')) return;
    try {
      await authFetch(`/api/admin/${type}/${id}`, { method: 'DELETE' });
      addToast('Submission deleted', 'success');
      await loadSubmissions();
    } catch (err) {
      addToast(err.message || 'Delete failed', 'error');
    }
  };

  const combinedNewsEvents = [
    ...news.map((n) => ({ ...n, type: 'news' })),
    ...events.map((e) => ({ ...e, type: 'event' })),
  ];

  const statsCards = [
    { label: 'Notices', count: notices.length, tab: 'notices', color: 'bg-navy text-white' },
    {
      label: 'News & Events',
      count: combinedNewsEvents.length,
      tab: 'news-events',
      color: 'bg-emerald text-white',
    },
    { label: 'Blogs', count: blogs.length, tab: 'blogs', color: 'bg-white text-navy border border-line' },
    { label: 'Faculty Members', count: faculty.length, tab: 'faculty', color: 'bg-white text-navy border border-line' },
    { label: 'Photo Gallery', count: photos.length, tab: 'photos', color: 'bg-white text-navy border border-line' },
    { label: 'Video Gallery', count: videos.length, tab: 'videos', color: 'bg-white text-navy border border-line' },
    { label: 'Download Centre', count: downloads.length, tab: 'downloads', color: 'bg-white text-navy border border-line' },
    { label: 'Mandatory Disclosure', count: disclosures.length, tab: 'disclosures', color: 'bg-white text-navy border border-line' },
    { label: 'Facilities', count: facilities.length, tab: 'facilities', color: 'bg-white text-navy border border-line' },
    { label: 'Student Life', count: studentLife.length, tab: 'student-life', color: 'bg-white text-navy border border-line' },
    { label: 'Alumni Connect', count: adminAlumni.length || publicAlumni.length, tab: 'alumni', color: 'bg-white text-navy border border-line' },
    {
      label: 'Admission Applications',
      count: admissions.length,
      tab: 'admissions',
      color: 'bg-gold-50 text-navy border border-gold/40',
    },
    {
      label: 'Contact Enquiries',
      count: contacts.length,
      tab: 'contacts',
      color: 'bg-emerald-50 text-navy border border-emerald/30',
    },
  ];

  return (
    <>
      <SEO title="Admin Panel" path="/admin" />
      <div className="h-screen overflow-hidden bg-surface flex">
        {/* Mobile Sidebar Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Fixed Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 h-screen shrink-0 bg-navy-dark text-white flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="SIPS Logo"
                className="w-10 h-10 rounded-full bg-white p-0.5 object-contain"
              />
              <div>
                <span className="block font-heading font-bold text-sm text-white">SIPS Admin</span>
                <span className="block text-[11px] text-gold-light">MySQL CMS</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-navy-100 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto sidebar-scroll">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-emerald text-white shadow-sm'
                      : 'text-navy-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10 space-y-2.5">
            <Link
              to="/"
              target="_blank"
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View Live Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-xs font-semibold text-red-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
          {/* Topbar */}
          <header className="bg-white border-b border-line px-4 sm:px-8 h-16 flex items-center justify-between gap-4 shrink-0 z-30">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg border border-line text-navy"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg sm:text-xl font-bold text-navy capitalize">
                {navItems.find((n) => n.id === activeTab)?.label || 'Dashboard'}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                  dbConnected
                    ? 'bg-emerald-50 text-emerald border-emerald/30'
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}
              >
                <Database className="w-3.5 h-3.5" />
                {dbConnected ? 'MySQL Connected' : 'API Offline'}
              </span>

              <button
                type="button"
                onClick={handleManualSync}
                title="Refresh data from MySQL"
                className="p-2 rounded-lg border border-line text-navy hover:bg-surface transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              </button>

              <div className="hidden md:block text-right">
                <p className="text-xs font-bold text-navy">{user?.name || 'Admin'}</p>
                <p className="text-[11px] text-ink-muted">{user?.email}</p>
              </div>
            </div>
          </header>

          {/* Scrollable Workspace */}
          <main className="p-4 sm:p-8 flex-1 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <div className="rounded-2xl bg-navy text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gold">
                      Real-Time Website Sync
                    </span>
                    <h2 className="text-2xl font-bold mt-1">
                      Welcome back, {user?.name || 'Administrator'}
                    </h2>
                    <p className="text-sm text-navy-100 mt-1 max-w-2xl">
                      Any changes published to Notices, News &amp; Events, Blogs, Faculty, Photo Gallery, or Video Gallery are stored in MySQL and automatically reflected across the entire public website.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {statsCards.map((st) => (
                    <button
                      key={st.label}
                      type="button"
                      onClick={() => setActiveTab(st.tab)}
                      className={`text-left rounded-2xl p-6 shadow-sm hover:shadow-card transition-all ${st.color}`}
                    >
                      <span className="text-xs font-semibold opacity-80">{st.label}</span>
                      <div className="text-3xl font-extrabold font-heading mt-2">{st.count}</div>
                      <span className="inline-block text-[11px] font-bold mt-3 underline">
                        Manage &rarr;
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notices' && (
              <ContentManager
                sectionKey="notices"
                items={notices}
                onSave={(payload, id) => handleSaveContent('notices', payload, id)}
                onDelete={(id) => handleDeleteContent('notices', id)}
              />
            )}

            {activeTab === 'news-events' && (
              <ContentManager
                sectionKey="news-events"
                items={combinedNewsEvents}
                onSave={(payload, id) => handleSaveContent('news-events', payload, id)}
                onDelete={(id) => handleDeleteContent('news-events', id)}
              />
            )}

            {activeTab === 'blogs' && (
              <ContentManager
                sectionKey="blogs"
                items={blogs}
                onSave={(payload, id) => handleSaveContent('blogs', payload, id)}
                onDelete={(id) => handleDeleteContent('blogs', id)}
              />
            )}

            {activeTab === 'faculty' && (
              <ContentManager
                sectionKey="faculty"
                items={faculty}
                onSave={(payload, id) => handleSaveContent('faculty', payload, id)}
                onDelete={(id) => handleDeleteContent('faculty', id)}
              />
            )}

            {activeTab === 'photos' && (
              <ContentManager
                sectionKey="photos"
                items={photos}
                onSave={(payload, id) => handleSaveContent('photos', payload, id)}
                onDelete={(id) => handleDeleteContent('photos', id)}
              />
            )}

            {activeTab === 'videos' && (
              <ContentManager
                sectionKey="videos"
                items={videos}
                onSave={(payload, id) => handleSaveContent('videos', payload, id)}
                onDelete={(id) => handleDeleteContent('videos', id)}
              />
            )}

            {activeTab === 'downloads' && (
              <ContentManager
                sectionKey="downloads"
                items={downloads}
                onSave={(payload, id) => handleSaveContent('downloads', payload, id)}
                onDelete={(id) => handleDeleteContent('downloads', id)}
              />
            )}

            {activeTab === 'disclosures' && (
              <ContentManager
                sectionKey="disclosures"
                items={disclosures}
                onSave={(payload, id) => handleSaveContent('disclosures', payload, id)}
                onDelete={(id) => handleDeleteContent('disclosures', id)}
              />
            )}

            {activeTab === 'facilities' && (
              <ContentManager
                sectionKey="facilities"
                items={facilities}
                onSave={(payload, id) => handleSaveContent('facilities', payload, id)}
                onDelete={(id) => handleDeleteContent('facilities', id)}
              />
            )}

            {activeTab === 'student-life' && (
              <ContentManager
                sectionKey="student-life"
                items={studentLife}
                onSave={(payload, id) => handleSaveContent('student-life', payload, id)}
                onDelete={(id) => handleDeleteContent('student-life', id)}
              />
            )}

            {activeTab === 'alumni' && (
              <ContentManager
                sectionKey="alumni"
                items={adminAlumni.length > 0 ? adminAlumni : publicAlumni}
                onSave={(payload, id) => handleSaveContent('alumni', payload, id)}
                onDelete={(id) => handleDeleteContent('alumni', id)}
              />
            )}

            {activeTab === 'admissions' && (
              <SubmissionsManager
                type="admissions"
                items={admissions}
                onStatusChange={(id, status) => handleSubmissionStatus('admissions', id, status)}
                onDelete={(id) => handleSubmissionDelete('admissions', id)}
                onRefresh={loadSubmissions}
              />
            )}

            {activeTab === 'contacts' && (
              <SubmissionsManager
                type="contacts"
                items={contacts}
                onStatusChange={(id, status) => handleSubmissionStatus('contacts', id, status)}
                onDelete={(id) => handleSubmissionDelete('contacts', id)}
                onRefresh={loadSubmissions}
              />
            )}
          </main>
        </div>
      </div>
    </>
  );
}

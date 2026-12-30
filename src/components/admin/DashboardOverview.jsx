import { useMemo, useState } from 'react';
import {
  Bell,
  Newspaper,
  BookOpen,
  Users,
  Image as ImageIcon,
  Video,
  FileDown,
  FileCheck2,
  Building2,
  Sparkles,
  UserCheck,
  GraduationCap,
  MessageSquare,
  ArrowUpRight,
  RefreshCw,
  CheckCircle2,
  Clock,
  TrendingUp,
  Layers,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import { formatDate } from '../../utils/helpers';

const PALETTE = ['#102A43', '#0F766E', '#D4A853', '#1E3A5F', '#0D9488', '#B48834', '#334E68'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl bg-navy-dark text-white px-3.5 py-2.5 shadow-lg border border-white/10 text-xs">
      {label && <p className="font-bold text-gold-light mb-1">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-navy-100">
            <span
              className="w-2 h-2 rounded-full inline-block"
              style={{ backgroundColor: entry.color || entry.payload?.fill || '#0F766E' }}
            />
            {entry.name}:
          </span>
          <span className="font-bold text-white">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function DashboardOverview({
  user,
  dbConnected,
  syncing,
  onSync,
  onNavigateTab,
  notices = [],
  news = [],
  events = [],
  blogs = [],
  faculty = [],
  photos = [],
  videos = [],
  downloads = [],
  disclosures = [],
  facilities = [],
  studentLife = [],
  alumni = [],
  admissions = [],
  contacts = [],
}) {
  const [admissionChartMode, setAdmissionChartMode] = useState('program'); // 'program' | 'status'

  const combinedNewsEvents = news.length + events.length;

  const pendingAdmissions = useMemo(
    () => admissions.filter((a) => a.status === 'Pending').length,
    [admissions]
  );
  const approvedAdmissions = useMemo(
    () => admissions.filter((a) => a.status === 'Approved' || a.status === 'Reviewed').length,
    [admissions]
  );
  const newContacts = useMemo(
    () => contacts.filter((c) => c.status === 'New').length,
    [contacts]
  );
  const resolvedContacts = useMemo(
    () => contacts.filter((c) => c.status === 'Resolved').length,
    [contacts]
  );

  const totalCmsRecords =
    notices.length +
    combinedNewsEvents +
    blogs.length +
    faculty.length +
    photos.length +
    videos.length +
    downloads.length +
    disclosures.length +
    facilities.length +
    studentLife.length +
    alumni.length;

  const heroKpis = [
    {
      label: 'Admission Applications',
      value: admissions.length,
      sub: `${pendingAdmissions} Pending Review`,
      progress: admissions.length ? Math.round((approvedAdmissions / admissions.length) * 100) : 0,
      progressLabel: 'Reviewed / Approved',
      icon: GraduationCap,
      tab: 'admissions',
      accent: 'border-t-4 border-t-gold',
      iconBg: 'bg-gold-50 text-gold-dark',
      barColor: 'bg-gold',
    },
    {
      label: 'Contact Enquiries',
      value: contacts.length,
      sub: `${newContacts} New Unread`,
      progress: contacts.length ? Math.round((resolvedContacts / contacts.length) * 100) : 0,
      progressLabel: 'Resolution Rate',
      icon: MessageSquare,
      tab: 'contacts',
      accent: 'border-t-4 border-t-emerald',
      iconBg: 'bg-emerald-50 text-emerald',
      barColor: 'bg-emerald',
    },
    {
      label: 'Published CMS Records',
      value: totalCmsRecords,
      sub: `${notices.length} Notices • ${blogs.length} Blogs`,
      progress: 100,
      progressLabel: 'Live on Website',
      icon: Layers,
      tab: 'notices',
      accent: 'border-t-4 border-t-navy',
      iconBg: 'bg-navy-50 text-navy',
      barColor: 'bg-navy',
    },
    {
      label: 'Faculty & Campus Assets',
      value: faculty.length + facilities.length,
      sub: `${faculty.length} Faculty • ${facilities.length} Facilities`,
      progress: 100,
      progressLabel: 'Synced with MySQL',
      icon: Users,
      tab: 'faculty',
      accent: 'border-t-4 border-t-emerald-dark',
      iconBg: 'bg-emerald-50 text-emerald-dark',
      barColor: 'bg-emerald-dark',
    },
  ];

  const moduleCards = [
    { label: 'Notices', count: notices.length, tab: 'notices', icon: Bell, category: 'Academic', tone: 'navy' },
    { label: 'News & Events', count: combinedNewsEvents, tab: 'news-events', icon: Newspaper, category: 'Updates', tone: 'emerald' },
    { label: 'Blogs', count: blogs.length, tab: 'blogs', icon: BookOpen, category: 'Editorial', tone: 'gold' },
    { label: 'Faculty', count: faculty.length, tab: 'faculty', icon: Users, category: 'Academics', tone: 'navy' },
    { label: 'Photo Gallery', count: photos.length, tab: 'photos', icon: ImageIcon, category: 'Media', tone: 'emerald' },
    { label: 'Video Gallery', count: videos.length, tab: 'videos', icon: Video, category: 'Media', tone: 'gold' },
    { label: 'Download Centre', count: downloads.length, tab: 'downloads', icon: FileDown, category: 'Resources', tone: 'navy' },
    { label: 'Mandatory Disclosure', count: disclosures.length, tab: 'disclosures', icon: FileCheck2, category: 'Compliance', tone: 'emerald' },
    { label: 'Facilities', count: facilities.length, tab: 'facilities', icon: Building2, category: 'Campus', tone: 'gold' },
    { label: 'Student Life', count: studentLife.length, tab: 'student-life', icon: Sparkles, category: 'Campus', tone: 'navy' },
    { label: 'Alumni Connect', count: alumni.length, tab: 'alumni', icon: UserCheck, category: 'Network', tone: 'emerald' },
    { label: 'Admissions', count: admissions.length, tab: 'admissions', icon: GraduationCap, category: 'Intake', tone: 'gold' },
    { label: 'Contact Enquiries', count: contacts.length, tab: 'contacts', icon: MessageSquare, category: 'Helpdesk', tone: 'navy' },
  ];

  const toneClasses = {
    navy: { badge: 'bg-navy-50 text-navy', border: 'hover:border-navy/40', dot: 'bg-navy' },
    emerald: { badge: 'bg-emerald-50 text-emerald', border: 'hover:border-emerald/40', dot: 'bg-emerald' },
    gold: { badge: 'bg-gold-50 text-gold-dark', border: 'hover:border-gold/50', dot: 'bg-gold' },
  };

  // Bar Chart Data: Content Distribution
  const contentChartData = useMemo(
    () => [
      { name: 'Notices', count: notices.length, fill: '#102A43' },
      { name: 'News', count: news.length, fill: '#0F766E' },
      { name: 'Events', count: events.length, fill: '#D4A853' },
      { name: 'Blogs', count: blogs.length, fill: '#1E3A5F' },
      { name: 'Faculty', count: faculty.length, fill: '#0D9488' },
      { name: 'Photos', count: photos.length, fill: '#102A43' },
      { name: 'Videos', count: videos.length, fill: '#0F766E' },
      { name: 'Downloads', count: downloads.length, fill: '#D4A853' },
      { name: 'Disclosures', count: disclosures.length, fill: '#334E68' },
      { name: 'Facilities', count: facilities.length, fill: '#0F766E' },
      { name: 'Campus Life', count: studentLife.length, fill: '#D4A853' },
      { name: 'Alumni', count: alumni.length, fill: '#102A43' },
    ],
    [
      notices.length,
      news.length,
      events.length,
      blogs.length,
      faculty.length,
      photos.length,
      videos.length,
      downloads.length,
      disclosures.length,
      facilities.length,
      studentLife.length,
      alumni.length,
    ]
  );

  // Pie Chart Data: Admissions by Program or Status
  const admissionBreakdownData = useMemo(() => {
    const map = {};
    admissions.forEach((item) => {
      const key =
        admissionChartMode === 'program'
          ? item.program || 'Unspecified'
          : item.status || 'Pending';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([name, value], idx) => ({
      name,
      value,
      fill: PALETTE[idx % PALETTE.length],
    }));
  }, [admissions, admissionChartMode]);

  // Area Chart Data: Submissions by Month
  const submissionsTrendData = useMemo(() => {
    const buckets = {};
    const addToBucket = (dateStr, field) => {
      const d = dateStr ? new Date(dateStr) : new Date();
      const valid = !Number.isNaN(d.getTime()) ? d : new Date();
      const key = `${valid.getFullYear()}-${String(valid.getMonth() + 1).padStart(2, '0')}`;
      const label = valid.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      if (!buckets[key]) {
        buckets[key] = { key, label, Admissions: 0, Enquiries: 0 };
      }
      buckets[key][field] += 1;
    };

    admissions.forEach((a) => addToBucket(a.created_at, 'Admissions'));
    contacts.forEach((c) => addToBucket(c.created_at, 'Enquiries'));

    const sorted = Object.values(buckets).sort((a, b) => a.key.localeCompare(b.key));
    if (sorted.length === 0) {
      const nowLabel = new Date().toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
      return [{ label: nowLabel, Admissions: 0, Enquiries: 0 }];
    }
    return sorted.slice(-6);
  }, [admissions, contacts]);

  // Faculty by Department
  const departmentBreakdown = useMemo(() => {
    const map = {};
    faculty.forEach((f) => {
      const dept = f.department || 'General';
      map[dept] = (map[dept] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [faculty]);

  // Recent combined activity
  const recentSubmissions = useMemo(() => {
    const admItems = admissions.map((a) => ({
      id: `adm-${a.id}`,
      type: 'Admission',
      tab: 'admissions',
      title: a.full_name,
      subtitle: `${a.program}${a.city ? ` • ${a.city}` : ''}`,
      status: a.status,
      date: a.created_at,
    }));
    const conItems = contacts.map((c) => ({
      id: `con-${c.id}`,
      type: 'Enquiry',
      tab: 'contacts',
      title: c.name,
      subtitle: c.course || 'General Enquiry',
      status: c.status,
      date: c.created_at,
    }));
    return [...admItems, ...conItems]
      .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
      .slice(0, 5);
  }, [admissions, contacts]);

  return (
    <div className="space-y-8">
      {/* Executive Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-dark via-navy to-navy-light text-white p-6 sm:p-8 shadow-card">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-gold-light">
              <Activity className="w-3.5 h-3.5 text-gold" />
              <span>Real-Time Institutional Analytics &amp; CMS</span>
            </div> */}
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading tracking-tight">
              Welcome back, {user?.name || 'Administrator'}
            </h2>
            <p className="text-sm text-navy-100 leading-relaxed">
              Monitor admission applications, student enquiries, and live website content synced directly with your MySQL database.
            </p>
          </div>

          {/* <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigateTab('admissions')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-navy-dark text-xs font-bold hover:bg-gold-light transition-colors shadow-sm"
            >
              <GraduationCap className="w-4 h-4" />
              Admissions ({pendingAdmissions} Pending)
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('contacts')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald text-white text-xs font-bold hover:bg-emerald-dark transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              Enquiries ({newContacts} New)
            </button>
            <button
              type="button"
              onClick={onSync}
              disabled={syncing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              {dbConnected ? 'Sync MySQL' : 'Retry Sync'}
            </button>
          </div> */}
        </div>
      </div>

      {/* Hero KPI Spotlight Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {heroKpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onNavigateTab(kpi.tab)}
              className={`group text-left bg-white rounded-2xl border border-line ${kpi.accent} p-5 shadow-sm hover:shadow-card transition-all duration-200 hover:-translate-y-0.5`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-ink-muted group-hover:text-navy group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold text-ink-muted">{kpi.label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold font-heading text-navy">{kpi.value}</span>
                  <span className="text-[11px] font-semibold text-emerald">{kpi.sub}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-line/70">
                <div className="flex items-center justify-between text-[11px] text-ink-muted mb-1.5">
                  <span>{kpi.progressLabel}</span>
                  <span className="font-bold text-navy">{kpi.progress}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-surface overflow-hidden">
                  <div
                    className={`h-full rounded-full ${kpi.barColor} transition-all duration-500`}
                    style={{ width: `${Math.min(100, Math.max(4, kpi.progress))}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Analytics Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Bar Chart: Content Distribution */}
        <div className="xl:col-span-7 bg-white rounded-2xl border border-line p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-navy flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald" />
                Website Content Distribution
              </h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Live record count across all CMS modules
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-surface border border-line text-navy self-start sm:self-auto">
              {totalCmsRecords} Total Items
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={contentChartData} margin={{ top: 8, right: 8, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                  interval={0}
                  angle={-28}
                  textAnchor="end"
                  height={50}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8FAFC' }} />
                <Bar dataKey="count" name="Records" radius={[6, 6, 0, 0]} maxBarSize={32}>
                  {contentChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart: Admissions Breakdown */}
        <div className="xl:col-span-5 bg-white rounded-2xl border border-line p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-base font-bold text-navy">Admissions Breakdown</h3>
              <p className="text-xs text-ink-muted mt-0.5">
                {admissionChartMode === 'program' ? 'Grouped by program applied' : 'Grouped by review status'}
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-line bg-surface p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAdmissionChartMode('program')}
                className={`px-2.5 py-1 rounded-md transition-colors ${admissionChartMode === 'program'
                  ? 'bg-navy text-white'
                  : 'text-ink-muted hover:text-navy'
                  }`}
              >
                Program
              </button>
              <button
                type="button"
                onClick={() => setAdmissionChartMode('status')}
                className={`px-2.5 py-1 rounded-md transition-colors ${admissionChartMode === 'status'
                  ? 'bg-navy text-white'
                  : 'text-ink-muted hover:text-navy'
                  }`}
              >
                Status
              </button>
            </div>
          </div>

          {admissions.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-10 text-center">
              <div className="w-12 h-12 rounded-full bg-surface border border-line flex items-center justify-center text-ink-muted mb-3">
                <GraduationCap className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-navy">No Admission Applications Yet</p>
              <p className="text-xs text-ink-muted mt-1 max-w-xs">
                Applications submitted from the frontend Admission page will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="h-72 w-full flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={admissionBreakdownData}
                    cx="50%"
                    cy="46%"
                    innerRadius={56}
                    outerRadius={86}
                    paddingAngle={3}
                    dataKey="value"
                    nameKey="name"
                  >
                    {admissionBreakdownData.map((entry, idx) => (
                      <Cell key={`pie-${idx}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Second Visual Row: Submissions Trend + Department & Recent Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Area Chart: Admissions & Enquiries Trend */}
        <div className="xl:col-span-6 bg-white rounded-2xl border border-line p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-5">
            <div>
              <h3 className="text-base font-bold text-navy">Admissions &amp; Enquiries Trend</h3>
              <p className="text-xs text-ink-muted mt-0.5">
                Monthly intake applications vs contact enquiries
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-navy">
                <span className="w-2.5 h-2.5 rounded-full bg-navy inline-block" /> Admissions
              </span>
              <span className="flex items-center gap-1.5 text-emerald">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald inline-block" /> Enquiries
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={submissionsTrendData} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#102A43" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#102A43" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="enqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F766E" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0F766E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={{ stroke: '#E2E8F0' }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#64748B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="Admissions"
                  stroke="#102A43"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#admGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="Enquiries"
                  stroke="#0F766E"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#enqGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Submissions & Faculty Snapshot */}
        <div className="xl:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-2xl border border-line p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-navy">Recent Submissions</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('admissions')}
                className="text-[11px] font-bold text-emerald hover:underline"
              >
                View All
              </button>
            </div>

            {recentSubmissions.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-xs text-ink-muted">
                <Clock className="w-6 h-6 mb-2 opacity-60" />
                No recent submissions yet.
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                {recentSubmissions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateTab(item.tab)}
                    className="w-full text-left p-3 rounded-xl bg-surface hover:bg-navy-50/50 border border-line/80 transition-colors flex items-start justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${item.type === 'Admission'
                            ? 'bg-gold-50 text-gold-dark'
                            : 'bg-emerald-50 text-emerald'
                            }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-xs font-bold text-navy truncate">{item.title}</span>
                      </div>
                      <p className="text-[11px] text-ink-muted truncate mt-1">{item.subtitle}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[10px] font-semibold text-navy">{item.status}</span>
                      <span className="block text-[10px] text-ink-muted mt-0.5">
                        {item.date ? formatDate(item.date) : '—'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Faculty by Department */}
          <div className="bg-white rounded-2xl border border-line p-5 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-navy">Faculty by Department</h3>
              <button
                type="button"
                onClick={() => onNavigateTab('faculty')}
                className="text-[11px] font-bold text-emerald hover:underline"
              >
                Manage
              </button>
            </div>

            {departmentBreakdown.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-xs text-ink-muted">
                <Users className="w-6 h-6 mb-2 opacity-60" />
                No faculty records loaded.
              </div>
            ) : (
              <div className="space-y-3 flex-1">
                {departmentBreakdown.map((dept) => {
                  const pct = faculty.length ? Math.round((dept.count / faculty.length) * 100) : 0;
                  return (
                    <div key={dept.name}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-navy truncate pr-2">{dept.name}</span>
                        <span className="font-bold text-emerald shrink-0">{dept.count}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-navy to-emerald"
                          style={{ width: `${Math.max(8, pct)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs text-ink-muted">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                Total Faculty
              </span>
              <span className="font-bold text-navy">{faculty.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Redesigned Quick-Access Module Tiles */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-navy">Quick Module Access</h3>
            <p className="text-xs text-ink-muted">
              Select any module tile to create, edit, or manage live website records
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            const tone = toneClasses[card.tone];
            return (
              <button
                key={card.tab}
                type="button"
                onClick={() => onNavigateTab(card.tab)}
                className={`group text-left bg-white rounded-2xl border border-line ${tone.border} p-5 shadow-sm hover:shadow-card transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tone.badge}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface border border-line text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                    <span className={`w-1.5 h-1.5 rounded-full ${tone.dot}`} />
                    {card.category}
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-ink-muted">{card.label}</p>
                    <p className="text-2xl font-extrabold font-heading text-navy mt-0.5">
                      {card.count}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald group-hover:translate-x-0.5 transition-transform">
                    Manage
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

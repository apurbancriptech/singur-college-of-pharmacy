import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen, Bell, Newspaper, Users, FileText } from 'lucide-react';
import { coursesData } from '../../data/courses';
import { noticesData } from '../../data/notices';
import { newsData } from '../../data/news';
import { facultyData } from '../../data/faculty';
import { blogsData } from '../../data/blogs';

const staticPages = [
  { title: 'About Institution', path: '/about', category: 'Page' },
  { title: 'Vision & Mission', path: '/vision-mission', category: 'Page' },
  { title: "Chairman's Message", path: '/chairman-message', category: 'Page' },
  { title: "Principal's Message", path: '/principal-message', category: 'Page' },
  { title: 'Academic Departments', path: '/departments', category: 'Page' },
  { title: 'Infrastructure & Laboratories', path: '/infrastructure', category: 'Page' },
  { title: 'Research & Development', path: '/research', category: 'Page' },
  { title: 'Training & Internship', path: '/training-internship', category: 'Page' },
  { title: 'Placement & Career Cell', path: '/placement', category: 'Page' },
  { title: 'Admission Process & Apply', path: '/admission', category: 'Page' },
  { title: 'Fee Structure', path: '/fee-structure', category: 'Page' },
  { title: 'Scholarships & Financial Aid', path: '/scholarship', category: 'Page' },
  { title: 'Student Life', path: '/student-life', category: 'Page' },
  { title: 'Photo Gallery', path: '/photo-gallery', category: 'Page' },
  { title: 'Video Gallery', path: '/video-gallery', category: 'Page' },
  { title: 'Alumni Network', path: '/alumni', category: 'Page' },
  { title: 'Institutional Committees', path: '/committees', category: 'Page' },
  { title: 'Mandatory Disclosure', path: '/mandatory-disclosure', category: 'Page' },
  { title: 'Download Centre', path: '/downloads', category: 'Page' },
  { title: 'Frequently Asked Questions', path: '/faq', category: 'Page' },
  { title: 'Contact Us', path: '/contact', category: 'Page' },
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const items = [
      ...coursesData.map((c) => ({
        title: `${c.name} (${c.code})`,
        subtitle: c.duration,
        path: `/courses/${c.slug}`,
        type: 'Course',
        icon: BookOpen,
      })),
      ...noticesData.map((n) => ({
        title: n.title,
        subtitle: `${n.category} • ${n.date}`,
        path: `/notices/${n.id}`,
        type: 'Notice',
        icon: Bell,
      })),
      ...newsData.map((n) => ({
        title: n.title,
        subtitle: n.category,
        path: '/news-events',
        type: 'News',
        icon: Newspaper,
      })),
      ...blogsData.map((b) => ({
        title: b.title,
        subtitle: `${b.category} • ${b.readTime}`,
        path: `/blogs/${b.slug}`,
        type: 'Blog',
        icon: FileText,
      })),
      ...facultyData.map((f) => ({
        title: f.name,
        subtitle: `${f.designation} • ${f.department}`,
        path: '/faculty',
        type: 'Faculty',
        icon: Users,
      })),
      ...staticPages.map((p) => ({
        title: p.title,
        subtitle: 'Institutional Page',
        path: p.path,
        type: 'Page',
        icon: FileText,
      })),
    ];

    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (path) => {
    setQuery('');
    onClose();
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-navy-dark/70 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search website"
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-line overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-line">
          <Search className="w-5 h-5 text-emerald shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses, notices, faculty, admissions, or pages..."
            className="w-full text-sm sm:text-base text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-ink-muted hover:bg-navy-50 hover:text-navy"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="p-4 text-sm text-ink-muted">
              <p className="font-semibold text-navy mb-2">Popular Searches</p>
              <div className="flex flex-wrap gap-2">
                {['B.Pharm', 'D.Pharm', 'Admission', 'Scholarship', 'Fee Structure', 'Notice'].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1.5 rounded-full bg-surface border border-line text-xs font-medium text-navy hover:border-emerald hover:text-emerald transition-colors"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-sm text-ink-muted">
              No matching pages, courses, or notices found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="divide-y divide-line/60">
              {results.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={`${item.path}-${idx}`}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.path)}
                      className="w-full flex items-center gap-3.5 px-3 py-3 rounded-xl hover:bg-surface text-left transition-colors group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0 group-hover:bg-emerald group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-navy truncate">{item.title}</p>
                        <p className="text-xs text-ink-muted truncate">{item.subtitle}</p>
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-navy-50 text-navy">
                        {item.type}
                      </span>
                      <ArrowRight className="w-4 h-4 text-ink-muted group-hover:text-emerald shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

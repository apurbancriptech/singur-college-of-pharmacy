import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDown, ArrowRight, Bell } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import { formatDate } from '../../utils/helpers';
import { useToast } from '../common/ToastContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const categories = ['All', 'Admission', 'Examination', 'Academic', 'General'];

export default function NoticeSection() {
  const [activeCat, setActiveCat] = useState('All');
  const { notices: noticesData } = useSiteData();
  const { addToast } = useToast();

  const filtered =
    activeCat === 'All'
      ? noticesData.slice(0, 5)
      : noticesData.filter((n) => n.category === activeCat).slice(0, 5);

  const handleDownload = (notice) => {
    if (notice.attachmentUrl) {
      window.open(notice.attachmentUrl, '_blank', 'noopener,noreferrer');
    } else {
      addToast(`Preparing sample PDF circular for: ${notice.title}`, 'info');
    }
  };

  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Official Circulars"
            title="Institutional Notice Board"
            subtitle="Important circulars regarding admissions, university examinations, academic calendars, and scholarships."
          />
          <Button to="/notices" variant="primary" className="shrink-0">
            All Notices
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                activeCat === cat
                  ? 'bg-navy text-white'
                  : 'bg-white text-ink-muted border border-line hover:border-navy hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-line divide-y divide-line shadow-sm">
          {filtered.map((notice) => (
            <div
              key={notice.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface/60 transition-colors"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0 mt-0.5">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald">
                      {notice.category}
                    </span>
                    <span className="text-xs text-ink-muted">{formatDate(notice.date)}</span>
                    {notice.isNew && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-gold text-navy-dark">
                        New
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/notices/${notice.id}`}
                    className="text-base font-bold text-navy hover:text-emerald transition-colors"
                  >
                    {notice.title}
                  </Link>
                  <p className="text-xs text-ink-muted mt-1">{notice.summary}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 sm:ml-4">
                <Link
                  to={`/notices/${notice.id}`}
                  className="px-3.5 py-2 rounded-lg border border-line text-xs font-semibold text-navy hover:bg-navy-50 transition-colors"
                >
                  Details
                </Link>
                <button
                  type="button"
                  onClick={() => handleDownload(notice)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-50 text-navy text-xs font-semibold hover:bg-emerald hover:text-white transition-colors"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

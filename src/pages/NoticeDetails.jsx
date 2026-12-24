import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, FileDown } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { formatDate } from '../utils/helpers';
import { useToast } from '../components/common/ToastContext';

export default function NoticeDetails() {
  const { id } = useParams();
  const { addToast } = useToast();
  const { notices: noticesData } = useSiteData();
  const notice = noticesData.find((n) => n.id === id) || noticesData[0];

  const breadcrumbs = [
    { label: 'Notice Board', path: '/notices' },
    { label: notice.refNo, path: `/notices/${notice.id}` },
  ];

  return (
    <>
      <SEO
        title={notice.title}
        description={notice.summary}
        path={`/notices/${notice.id}`}
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow={`${notice.category} Circular`}
        title={notice.title}
        subtitle={`Ref No: ${notice.refNo} • Published on ${formatDate(notice.date)}`}
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <Calendar className="w-4 h-4 text-emerald" />
                <span>{formatDate(notice.date)}</span>
              </div>
              {notice.attachmentUrl ? (
                <a
                  href={notice.attachmentUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  {notice.pdfLabel || 'Download Attachment'}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => addToast(`Downloading: ${notice.pdfLabel}`, 'info')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald text-white text-xs font-semibold hover:bg-emerald-dark transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  {notice.pdfLabel}
                </button>
              )}
            </div>

            <div className="space-y-4 text-base text-ink leading-relaxed">
              <p className="font-semibold text-navy">{notice.summary}</p>
              {notice.body.map((para, i) => (
                <p key={i} className="text-ink-muted">
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-6 border-t border-line">
              <Link
                to="/notices"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-emerald"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Notice Board
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

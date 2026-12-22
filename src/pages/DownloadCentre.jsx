import { FileDown, FileText } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { downloadsData } from '../data/testimonials';
import { useToast } from '../components/common/ToastContext';

export default function DownloadCentre() {
  const { addToast } = useToast();
  const breadcrumbs = [{ label: 'Download Centre', path: '/downloads' }];

  return (
    <>
      <SEO
        title="Download Centre"
        description="Download SIPS prospectus, admission forms, academic calendar, PCI syllabus, and placement brochure."
        path="/downloads"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Student & Admission Resources"
        title="Download Centre"
        subtitle="Access official institutional prospectus, academic calendars, application forms, and student handbooks."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="rounded-2xl border border-line divide-y divide-line bg-surface">
            {downloadsData.map((dl) => (
              <div
                key={dl.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                      {dl.category}
                    </span>
                    <h2 className="text-base font-bold text-navy">{dl.title}</h2>
                    <p className="text-xs text-ink-muted mt-0.5">Format: PDF • {dl.size}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => addToast(`Preparing sample download: ${dl.title}`, 'info')}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-navy text-white text-xs font-semibold hover:bg-emerald transition-colors shrink-0"
                >
                  <FileDown className="w-4 h-4" />
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

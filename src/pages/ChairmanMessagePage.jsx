import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { leadershipMessages } from '../data/institution';

export default function ChairmanMessagePage() {
  const { chairman } = leadershipMessages;
  const breadcrumbs = [
    { label: 'About Us', path: '/about' },
    { label: "Chairman's Message", path: '/chairman-message' },
  ];

  return (
    <>
      <SEO
        title="Chairman's Message"
        description={`Read the institutional message from ${chairman.name}, ${chairman.designation}.`}
        path="/chairman-message"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Leadership"
        title="Chairman's Message"
        subtitle="Institutional philosophy and long-term commitment to accessible, high-standard pharmacy education."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-line shadow-card">
              <img
                src={chairman.image}
                alt={chairman.name}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="p-5 bg-surface">
                <h2 className="text-lg font-bold text-navy">{chairman.name}</h2>
                <p className="text-sm font-semibold text-emerald">{chairman.designation}</p>
                <p className="text-xs text-ink-muted mt-1">{chairman.qualification}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <blockquote className="text-xl sm:text-2xl font-bold text-navy leading-snug border-l-4 border-gold pl-5">
              &ldquo;{chairman.excerpt}&rdquo;
            </blockquote>
            {chairman.fullMessage.map((para, i) => (
              <p key={i} className="text-base text-ink-muted leading-relaxed">
                {para}
              </p>
            ))}
            <p className="text-xs text-ink-muted italic pt-4 border-t border-line">
              {chairman.visionNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

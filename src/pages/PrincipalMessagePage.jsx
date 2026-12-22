import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { leadershipMessages } from '../data/institution';

export default function PrincipalMessagePage() {
  const { principal } = leadershipMessages;
  const breadcrumbs = [
    { label: 'About Us', path: '/about' },
    { label: "Principal's Message", path: '/principal-message' },
  ];

  return (
    <>
      <SEO
        title="Principal's Message"
        description={`Read the welcome message and academic vision from ${principal.name}, ${principal.designation}.`}
        path="/principal-message"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Academic Leadership"
        title="Principal's Message"
        subtitle="Fostering scientific curiosity, laboratory discipline, and compassionate patient-centered pharmacy."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4">
            <div className="rounded-2xl overflow-hidden border border-line shadow-card">
              <img
                src={principal.image}
                alt={principal.name}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="p-5 bg-surface">
                <h2 className="text-lg font-bold text-navy">{principal.name}</h2>
                <p className="text-sm font-semibold text-emerald">{principal.designation}</p>
                <p className="text-xs text-ink-muted mt-1">{principal.qualification}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <blockquote className="text-xl sm:text-2xl font-bold text-navy leading-snug border-l-4 border-emerald pl-5">
              &ldquo;{principal.excerpt}&rdquo;
            </blockquote>
            {principal.fullMessage.map((para, i) => (
              <p key={i} className="text-base text-ink-muted leading-relaxed">
                {para}
              </p>
            ))}
            <p className="text-xs text-ink-muted italic pt-4 border-t border-line">
              {principal.visionNote}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

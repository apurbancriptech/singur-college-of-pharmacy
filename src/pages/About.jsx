import { CheckCircle2, Users, Target, Award } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { aboutContent, institutionInfo, leadershipMessages } from '../data/institution';

export default function About() {
  const breadcrumbs = [{ label: 'About Us', path: '/about' }];

  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${institutionInfo.name}, our history, vision, mission, core values, and governing body.`}
        path="/about"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="About Institution"
        title={`About ${institutionInfo.name}`}
        subtitle="Committed to academic excellence, ethical pharmaceutical practice, and research-driven healthcare education in West Bengal."
        breadcrumbs={breadcrumbs}
      />

      {/* Institutional Overview */}
      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Institutional Heritage"
              title="Building Competence & Integrity in Pharmacy"
              subtitle={aboutContent.history}
            />
            <div className="mt-6 space-y-3">
              {aboutContent.objectives.map((obj) => (
                <div key={obj} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80"
              alt="SIPS Campus Building"
              className="rounded-2xl shadow-card border border-line w-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values */}
      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-navy text-white rounded-2xl p-8">
              <Target className="w-8 h-8 text-gold mb-4" />
              <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
              <p className="text-navy-100 leading-relaxed text-sm sm:text-base">
                {aboutContent.vision}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-line p-8">
              <Award className="w-8 h-8 text-emerald mb-4" />
              <h2 className="text-2xl font-bold text-navy mb-3">Our Mission</h2>
              <ul className="space-y-2.5 text-sm text-ink-muted">
                {aboutContent.mission.map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="text-xl font-bold text-navy mb-5">Core Institutional Values</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutContent.coreValues.map((val) => (
              <div key={val.title} className="bg-white rounded-xl border border-line p-5">
                <h4 className="font-bold text-navy text-base">{val.title}</h4>
                <p className="text-xs text-ink-muted mt-2 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Quick Links */}
      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                Chairman&apos;s Desk
              </span>
              <h3 className="text-xl font-bold text-navy mt-1">
                {leadershipMessages.chairman.name}
              </h3>
              <p className="text-sm text-ink-muted mt-3">&ldquo;{leadershipMessages.chairman.excerpt}&rdquo;</p>
            </div>
            <div className="mt-5">
              <Button to="/chairman-message" variant="outline" size="sm">
                Read Chairman&apos;s Message
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                Principal&apos;s Desk
              </span>
              <h3 className="text-xl font-bold text-navy mt-1">
                {leadershipMessages.principal.name}
              </h3>
              <p className="text-sm text-ink-muted mt-3">&ldquo;{leadershipMessages.principal.excerpt}&rdquo;</p>
            </div>
            <div className="mt-5">
              <Button to="/principal-message" variant="outline" size="sm">
                Read Principal&apos;s Message
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Governing Body */}
      <section className="section-padding bg-surface">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Governance"
            title="Governing Body (Sample Structure)"
            subtitle="Providing strategic oversight, academic accountability, and transparent institutional administration."
            className="mb-8"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutContent.governingBody.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl border border-line p-5 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-navy text-sm">{member.name}</h4>
                  <p className="text-xs font-semibold text-emerald mt-0.5">{member.role}</p>
                  <p className="text-xs text-ink-muted mt-0.5">{member.affiliation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

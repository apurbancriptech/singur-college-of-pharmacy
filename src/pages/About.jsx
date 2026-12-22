import { useState } from 'react';
import {
  CheckCircle2,
  Users,
  Target,
  Award,
  ChevronDown,
  HelpCircle,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import SectionHeading from '../components/common/SectionHeading';
import Button from '../components/common/Button';
import { aboutContent, institutionInfo, leadershipMessages } from '../data/institution';
import { faqsData } from '../data/faqs';

export default function About() {
  const breadcrumbs = [{ label: 'About Us', path: '/about' }];
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState(faqsData[0]?.id || null);

  const faqCategories = ['All', ...new Set(faqsData.map((f) => f.category))];
  const filteredFaqs =
    faqCategory === 'All' ? faqsData : faqsData.filter((f) => f.category === faqCategory);

  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${institutionInfo.name}, our history, vision, mission, core values, governing body, and FAQs.`}
        path="/about"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="About Institution"
        title={`About ${institutionInfo.name}`}
        subtitle="Committed to academic excellence, ethical pharmaceutical practice, and research-driven healthcare education in West Bengal."
        breadcrumbs={breadcrumbs}
      />

      {/* Institutional Overview with Multi-Image Editorial Collage */}
      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/infrastructure" variant="primary" size="sm">
                Explore Campus &amp; Labs
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/courses" variant="outline" size="sm">
                View Programs
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 rounded-2xl overflow-hidden shadow-card border border-line aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80"
                alt="SIPS Campus Building"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-line aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=700&q=80"
                alt="Pharmaceutics practical laboratory"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-sm border border-line aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=700&q=80"
                alt="Central and digital pharmacy library"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values with Campus Strip */}
      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-navy text-white rounded-2xl overflow-hidden flex flex-col justify-between">
              <div className="p-8">
                <Target className="w-8 h-8 text-gold mb-4" />
                <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
                <p className="text-navy-100 leading-relaxed text-sm sm:text-base">
                  {aboutContent.vision}
                </p>
              </div>
              <div className="h-44 overflow-hidden border-t border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80"
                  alt="Analytical pharmaceutical research"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-85"
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-line overflow-hidden flex flex-col justify-between">
              <div className="p-8">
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
              <div className="h-44 overflow-hidden border-t border-line">
                <img
                  src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80"
                  alt="Pharmacy students conducting laboratory experiments"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <h3 className="text-xl font-bold text-navy mb-5">Core Institutional Values</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutContent.coreValues.map((val, idx) => (
              <div
                key={val.title}
                className="bg-white rounded-xl border border-line p-5 hover:shadow-card transition-shadow"
              >
                <span className="inline-block text-[11px] font-bold text-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full mb-2.5">
                  0{idx + 1}
                </span>
                <h4 className="font-bold text-navy text-base">{val.title}</h4>
                <p className="text-xs text-ink-muted mt-2 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Quick Links with Portraits */}
      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Academic & Trust Leadership"
            title="Messages from Our Leadership"
            subtitle="Guiding SIPS with integrity, academic foresight, and student-first governance."
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={leadershipMessages.chairman.image}
                alt={leadershipMessages.chairman.name}
                loading="lazy"
                className="w-24 h-28 sm:w-28 sm:h-36 rounded-xl object-cover border border-line shrink-0"
              />
              <div className="flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                    Chairman&apos;s Desk
                  </span>
                  <h3 className="text-lg font-bold text-navy mt-1">
                    {leadershipMessages.chairman.name}
                  </h3>
                  <p className="text-xs text-ink-muted">{leadershipMessages.chairman.designation}</p>
                  <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">
                    &ldquo;{leadershipMessages.chairman.excerpt}&rdquo;
                  </p>
                </div>
                <div className="mt-4">
                  <Button to="/chairman-message" variant="outline" size="sm">
                    Read Chairman&apos;s Message
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6 flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={leadershipMessages.principal.image}
                alt={leadershipMessages.principal.name}
                loading="lazy"
                className="w-24 h-28 sm:w-28 sm:h-36 rounded-xl object-cover border border-line shrink-0"
              />
              <div className="flex flex-col justify-between h-full">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                    Principal&apos;s Desk
                  </span>
                  <h3 className="text-lg font-bold text-navy mt-1">
                    {leadershipMessages.principal.name}
                  </h3>
                  <p className="text-xs text-ink-muted">{leadershipMessages.principal.designation}</p>
                  <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">
                    &ldquo;{leadershipMessages.principal.excerpt}&rdquo;
                  </p>
                </div>
                <div className="mt-4">
                  <Button to="/principal-message" variant="outline" size="sm">
                    Read Principal&apos;s Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governing Body with Supporting Visual */}
      <section className="section-padding bg-surface border-b border-line">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Governance"
                title="Governing Body"
                subtitle="Providing strategic oversight, academic accountability, and transparent institutional administration."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-line shadow-sm aspect-[16/9]">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=900&q=80"
                  alt="Academic council and seminar hall session"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutContent.governingBody.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-xl border border-line p-5 flex items-start gap-3.5 shadow-sm"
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

      {/* Modern FAQs Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro & Contact Card */}
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                eyebrow="Frequently Asked Questions"
                title="Everything You Need to Know About SIPS"
                subtitle="Quick answers on pharmacy programs, eligibility, scholarships, campus facilities, and career support."
              />

              <div className="rounded-2xl bg-navy text-white p-6 space-y-4 shadow-card">
                <div className="w-11 h-11 rounded-xl bg-gold/20 text-gold flex items-center justify-center">
                  <HelpCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Still Have Questions?</h3>
                  <p className="text-xs sm:text-sm text-navy-100 mt-1.5 leading-relaxed">
                    Speak directly with our Admission &amp; Academic Counseling Desk for personalized guidance.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Button to="/contact" variant="gold" size="sm">
                    <PhoneCall className="w-4 h-4" />
                    Contact Us
                  </Button>
                  <Button to="/admission" variant="outlineWhite" size="sm">
                    Apply Online
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Interactive Category Filter + Accordion */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2">
                {faqCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFaqCategory(cat);
                      setOpenFaqId(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${faqCategory === cat
                        ? 'bg-emerald text-white'
                        : 'bg-surface text-ink-muted border border-line hover:text-navy'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {filteredFaqs.map((faq, idx) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border transition-all duration-200 overflow-hidden ${isOpen
                          ? 'border-emerald/50 bg-white shadow-card'
                          : 'border-line bg-surface hover:bg-white'
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left"
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${isOpen
                                ? 'bg-emerald text-white'
                                : 'bg-navy-50 text-navy'
                              }`}
                          >
                            0{idx + 1}
                          </span>
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald mb-0.5">
                              {faq.category}
                            </span>
                            <span className="font-bold text-sm sm:text-base text-navy">
                              {faq.question}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald' : 'text-ink-muted'
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pl-[3.75rem] text-sm text-ink-muted leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

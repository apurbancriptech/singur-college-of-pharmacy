import { Target, Compass, CheckCircle2 } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import ModernFAQSection from '../components/common/ModernFAQSection';
import { aboutContent } from '../data/institution';

const visionMissionFaqs = [
  {
    id: 'vm-faq-1',
    category: 'Vision & Quality',
    question: 'How does SIPS align its curriculum with Pharmacy Council of India (PCI) standards?',
    answer:
      'All academic programs follow the prescribed PCI Education Regulations and affiliating university credit frameworks, ensuring standardized theory hours, practicals, and hospital/industrial training.',
  },
  {
    id: 'vm-faq-2',
    category: 'Research & Ethics',
    question: 'What role does ethical practice play in pharmaceutical education at SIPS?',
    answer:
      'Students are trained in Good Laboratory Practices (GLP), pharmacovigilance ethics, patient counseling confidentiality, and rational drug use from their foundational semesters.',
  },
  {
    id: 'vm-faq-3',
    category: 'Student Support',
    question: 'How does the institution support students from diverse backgrounds?',
    answer:
      'We provide dedicated faculty mentorship, remedial academic sessions, GPAT preparation, and full institutional verification support for state and central scholarships.',
  },
  {
    id: 'vm-faq-4',
    category: 'Community Outreach',
    question: 'What community healthcare initiatives are organized under the college mission?',
    answer:
      'Our NSS unit and Pharmacy Practice department regularly conduct free diabetes screening, blood group camps, and medicine adherence awareness drives in Singur and neighboring villages.',
  },
];

export default function VisionMission() {
  const breadcrumbs = [
    { label: 'About Us', path: '/about' },
    { label: 'Vision & Mission', path: '/vision-mission' },
  ];

  return (
    <>
      <SEO
        title="Vision & Mission"
        description="Explore the vision, mission, core values, and strategic objectives of Singur Institute of Pharmaceutical Sciences."
        path="/vision-mission"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Purpose & Direction"
        title="Vision, Mission & Core Values"
        subtitle="Guiding principles that shape our academic rigor, research culture, and commitment to community health."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-12">
          {/* Vision & Mission Cards with Supporting Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-navy text-white overflow-hidden flex flex-col justify-between shadow-card">
              <div className="p-8 sm:p-10">
                <div className="w-12 h-12 rounded-xl bg-gold/20 text-gold flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Institutional Vision</h2>
                <p className="text-navy-100 leading-relaxed text-base">{aboutContent.vision}</p>
              </div>
              <div className="h-52 overflow-hidden border-t border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1000&q=80"
                  alt="Pharmaceutical research instrumentation at SIPS"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-surface border border-line overflow-hidden flex flex-col justify-between shadow-sm">
              <div className="p-8 sm:p-10">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald flex items-center justify-center mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-navy mb-4">Institutional Mission</h2>
                <ul className="space-y-3">
                  {aboutContent.mission.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="h-52 overflow-hidden border-t border-line">
                <img
                  src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1000&q=80"
                  alt="Students performing practical formulation experiments"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-2xl font-bold text-navy mb-6">Core Values</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {aboutContent.coreValues.map((val, idx) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-line bg-surface p-6 hover:bg-white hover:shadow-card transition-all"
                >
                  <span className="inline-block text-[11px] font-bold text-emerald bg-emerald-50 px-2.5 py-0.5 rounded-full mb-3">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-navy">{val.title}</h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{val.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Life & Academic Culture Visual Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="rounded-2xl overflow-hidden border border-line aspect-[16/10] relative group">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80"
                alt="Central Pharmacy Library"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">Central &amp; Digital Library</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-line aspect-[16/10] relative group">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80"
                alt="Clinical pharmacy mentoring"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">Clinical &amp; Patient Care Training</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-line aspect-[16/10] relative group">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
                alt="Collaborative student research"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent flex items-end p-4">
                <span className="text-xs font-semibold text-white">Collaborative Academic Culture</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModernFAQSection
        faqs={visionMissionFaqs}
        eyebrow="Vision & Values FAQs"
        title="Questions About Our Academic Philosophy"
        subtitle="Learn how our vision and mission translate into everyday laboratory training, ethics, and student support."
        bgClass="bg-surface"
      />
    </>
  );
}

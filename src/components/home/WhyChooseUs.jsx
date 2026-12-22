import {
  FlaskConical,
  Users,
  Briefcase,
  Microscope,
  HeartHandshake,
  Award,
  BookOpenCheck,
  Building2,
} from 'lucide-react';
import SectionHeading from '../common/SectionHeading';

const reasons = [
  {
    icon: Users,
    title: 'Experienced Faculty',
    desc: 'Ph.D. and M.Pharm mentors committed to classroom clarity, lab supervision, and GPAT guidance.',
    span: 'lg:col-span-2',
  },
  {
    icon: FlaskConical,
    title: 'Modern Laboratories',
    desc: 'Dedicated instrumentation room with HPLC, UV-Vis, dissolution & tablet compression units.',
    span: 'lg:col-span-1',
  },
  {
    icon: Building2,
    title: 'Industry-Oriented Education',
    desc: 'Curriculum enriched with cGMP, Quality by Design (QbD), and regulatory documentation.',
    span: 'lg:col-span-1',
  },
  {
    icon: Microscope,
    title: 'Research Opportunities',
    desc: 'Undergraduate and postgraduate project mentorship, seminars, and scientific poster expos.',
    span: 'lg:col-span-2',
  },
  {
    icon: HeartHandshake,
    title: 'Practical & Hospital Training',
    desc: 'Structured hospital pharmacy postings and regional WHO-GMP industrial visits.',
    span: 'lg:col-span-1',
  },
  {
    icon: Briefcase,
    title: 'Placement Assistance',
    desc: 'Active Training & Placement Cell guiding students toward QA/QC, R&D, and clinical roles.',
    span: 'lg:col-span-1',
  },
  {
    icon: BookOpenCheck,
    title: 'Student-Centric Learning',
    desc: 'Small batch lab ratios, remedial classes, and digital library access.',
    span: 'lg:col-span-1',
  },
  {
    icon: Award,
    title: 'Academic Excellence',
    desc: 'Outcome-based assessment and continuous mentoring for university & national exams.',
    span: 'lg:col-span-1',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-surface editorial-grid border-b border-line">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Why Choose SIPS"
          title="An Academic Ecosystem Built for Pharmaceutical Mastery"
          subtitle="Combining disciplined laboratory training, faculty mentorship, and career readiness in a supportive Singur campus."
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`bg-white rounded-2xl border border-line p-6 shadow-sm hover:shadow-card-hover hover:border-emerald/40 transition-all duration-200 ${item.span}`}
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

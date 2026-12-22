import { ArrowRight } from 'lucide-react';
import { trainingActivities } from '../../data/facilities';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function TrainingSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Training & Industry Collaboration"
            title="Real-World Exposure Beyond the Classroom"
            subtitle="Structured industrial visits, hospital pharmacy postings, MoUs, and instrumentation workshops bridge academia and healthcare practice."
          />
          <Button to="/training-internship" variant="outline" className="shrink-0">
            Training & Internships
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-10">
          {trainingActivities.map((item, idx) => (
            <div
              key={item.title}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl overflow-hidden border border-line shadow-card aspect-[16/10]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald">
                  0{idx + 1} • Experiential Learning
                </span>
                <h3 className="text-2xl font-bold text-navy mt-2">{item.title}</h3>
                <p className="mt-3 text-base text-ink-muted leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

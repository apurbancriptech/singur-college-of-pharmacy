import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { departmentsData } from '../../data/departments';
import SectionHeading from '../common/SectionHeading';

export default function DepartmentsSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Academic Departments"
            title="Specialized Pillars of Pharmaceutical Science"
            subtitle="Six dedicated departments integrating core theory, analytical instrumentation, and translational research."
          />
          <Link
            to="/departments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-navy transition-colors shrink-0"
          >
            Explore All Departments
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departmentsData.map((dept) => (
            <div
              key={dept.id}
              className="group rounded-2xl border border-line overflow-hidden bg-surface hover:bg-white hover:shadow-card-hover transition-all duration-300 flex flex-col"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={dept.image}
                  alt={dept.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-semibold text-gold-light">
                  HOD: {dept.head}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-navy">{dept.name}</h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">{dept.shortDesc}</p>
                </div>
                <Link
                  to="/departments"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald hover:text-navy transition-colors"
                >
                  Explore Department
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

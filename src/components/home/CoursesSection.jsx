import { Clock, CheckCircle, ArrowRight } from 'lucide-react';
import { coursesData } from '../../data/courses';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function CoursesSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Academic Programs"
            title="Career-Focused Pharmacy Education"
            subtitle="Structured diploma, undergraduate, and postgraduate programs combining PCI-aligned curricula with practical laboratory mastery."
          />
          <Button to="/courses" variant="outline" className="shrink-0">
            View All Programs
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {coursesData.map((course) => (
            <article
              key={course.id}
              className="group bg-white rounded-2xl border border-line overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-navy text-white text-xs font-bold">
                    {course.code}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/95 text-navy text-xs font-semibold">
                    {course.level}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-navy group-hover:text-emerald transition-colors">
                  {course.name}
                </h3>
                <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed flex-1">
                  {course.shortDescription}
                </p>

                <div className="mt-4 pt-4 border-t border-line text-xs text-ink-muted flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-navy">Eligibility:</strong> {course.eligibility}
                  </span>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Button to={`/courses/${course.slug}`} variant="outline" size="sm" className="flex-1">
                    Learn More
                  </Button>
                  <Button to="/admission" variant="secondary" size="sm" className="flex-1">
                    Apply Now
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

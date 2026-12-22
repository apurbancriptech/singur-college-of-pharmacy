import { Clock, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { coursesData } from '../data/courses';

export default function Courses() {
  const breadcrumbs = [{ label: 'Courses Offered', path: '/courses' }];

  return (
    <>
      <SEO
        title="Courses Offered"
        description="Explore D.Pharm, B.Pharm, and M.Pharm programs offered at Singur Institute of Pharmaceutical Sciences."
        path="/courses"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Academics"
        title="Pharmacy Programs Offered"
        subtitle="Comprehensive diploma, undergraduate, and postgraduate curricula aligned with Pharmacy Council of India standards."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom space-y-10">
          {coursesData.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl border border-line bg-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm hover:shadow-card transition-shadow"
            >
              <div className="lg:col-span-5 h-64 lg:h-auto">
                <img
                  src={course.image}
                  alt={course.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-navy text-white text-xs font-bold">
                      {course.code}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald text-xs font-semibold">
                      {course.level}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-navy">{course.name}</h2>
                  <p className="mt-3 text-sm text-ink-muted leading-relaxed">{course.overview}</p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center gap-2 text-navy bg-surface p-3 rounded-lg border border-line">
                      <Clock className="w-4 h-4 text-emerald shrink-0" />
                      <span>
                        <strong>Duration:</strong> {course.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-navy bg-surface p-3 rounded-lg border border-line">
                      <Users className="w-4 h-4 text-emerald shrink-0" />
                      <span>
                        <strong>Intake:</strong> {course.intake}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-2 text-xs text-ink-muted">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-navy">Eligibility:</strong> {course.eligibility}
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-line flex flex-wrap gap-3">
                  <Button to={`/courses/${course.slug}`} variant="primary" size="sm">
                    View Full Curriculum & Details
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button to="/admission" variant="secondary" size="sm">
                    Apply for Admission
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

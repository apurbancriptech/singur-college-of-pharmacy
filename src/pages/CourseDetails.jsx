import { useParams, Link } from 'react-router-dom';
import { Clock, Users, CheckCircle2, Briefcase, ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import ModernFAQSection from '../components/common/ModernFAQSection';
import { coursesData } from '../data/courses';

export default function CourseDetails() {
  const { slug } = useParams();
  const course = coursesData.find((c) => c.slug === slug) || coursesData[0];

  const breadcrumbs = [
    { label: 'Courses', path: '/courses' },
    { label: course.code, path: `/courses/${course.slug}` },
  ];

  return (
    <>
      <SEO
        title={`${course.name} (${course.code})`}
        description={course.shortDescription}
        path={`/courses/${course.slug}`}
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow={course.level}
        title={`${course.name} (${course.code})`}
        subtitle={course.shortDescription}
        breadcrumbs={breadcrumbs}
        backgroundImage={course.image}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Program Overview + Featured Image */}
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-navy mb-3">Program Overview</h2>
                <p className="text-base text-ink-muted leading-relaxed">{course.overview}</p>
              </div>

              {course.galleryImages && course.galleryImages.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  {course.galleryImages.map((img) => (
                    <div
                      key={img.caption}
                      className="group rounded-2xl overflow-hidden border border-line bg-surface shadow-sm"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3 bg-white">
                        <p className="text-xs font-semibold text-navy">{img.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Key Program Highlights */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4">Key Program Highlights</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 p-4 rounded-xl bg-surface border border-line text-sm text-ink"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum Structure */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4">Curriculum Structure</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {course.curriculum.map((block) => (
                  <div key={block.year} className="rounded-xl border border-line p-5 bg-surface">
                    <h4 className="font-bold text-base mb-3 text-emerald">{block.year}</h4>
                    <ul className="space-y-1.5 text-sm text-ink-muted">
                      {block.subjects.map((sub) => (
                        <li key={sub}>• {sub}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Career Opportunities */}
            <div>
              <h3 className="text-xl font-bold text-navy mb-4">Career Opportunities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.careers.map((car) => (
                  <div key={car} className="flex items-center gap-2.5 text-sm text-navy font-medium">
                    <Briefcase className="w-4 h-4 text-emerald shrink-0" />
                    <span>{car}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-line bg-surface overflow-hidden sticky top-24 shadow-sm">
              <div className="h-44 overflow-hidden border-b border-line">
                <img
                  src={course.image}
                  alt={course.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-navy">Quick Program Facts</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-emerald shrink-0 mt-1" />
                    <div>
                      <span className="block text-xs text-ink-muted">Duration</span>
                      <span className="font-semibold text-navy">{course.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Users className="w-4 h-4 text-emerald shrink-0 mt-1" />
                    <div>
                      <span className="block text-xs text-ink-muted">Approved Intake</span>
                      <span className="font-semibold text-navy">{course.intake}</span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-line">
                    <span className="block text-xs text-ink-muted">Eligibility</span>
                    <span className="text-xs font-medium text-navy mt-1 block leading-relaxed">
                      {course.eligibility}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-line">
                    <span className="block text-xs text-ink-muted">Indicative Fee</span>
                    <span className="font-bold text-emerald">{course.feeSummary}</span>
                  </div>
                </div>

                <div className="pt-2 space-y-2.5">
                  <Button to="/admission" variant="secondary" className="w-full">
                    Apply for {course.code}
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <Button to="/fee-structure" variant="outline" className="w-full">
                    View Fee Structure
                  </Button>
                </div>

                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-navy pt-2"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to All Courses
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Course-Specific Modern FAQs */}
      <ModernFAQSection
        faqs={course.faqs}
        eyebrow={`${course.code} FAQs`}
        title={`Frequently Asked Questions About ${course.code}`}
        subtitle={`Clear answers on ${course.name} eligibility, laboratory training, career scope, and admissions.`}
        bgClass="bg-surface"
      />
    </>
  );
}

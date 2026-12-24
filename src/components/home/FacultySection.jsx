import { ArrowRight, GraduationCap } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function FacultySection() {
  const { faculty: facultyData } = useSiteData();
  const featured = facultyData.slice(0, 4);

  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Academic Leadership"
            title="Distinguished Faculty & Research Mentors"
            subtitle="Our faculty members bring doctoral research, industrial QA/QC expertise, and dedicated student mentorship."
          />
          <Button to="/faculty" variant="outline" className="shrink-0">
            View All Faculty
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((member) => (
            <div
              key={member.id}
              className="group bg-surface rounded-2xl border border-line overflow-hidden hover:bg-white hover:shadow-card-hover transition-all duration-200 flex flex-col"
            >
              <div className="aspect-[4/4] overflow-hidden bg-navy-50">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                    {member.department}
                  </span>
                  <h3 className="text-base font-bold text-navy mt-1">{member.name}</h3>
                  <p className="text-xs font-medium text-ink-muted mt-0.5">{member.designation}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-navy bg-white px-2.5 py-1 rounded-md border border-line">
                    <GraduationCap className="w-3.5 h-3.5 text-gold-dark" />
                    {member.qualification}
                  </p>
                </div>
                <Button to="/faculty" variant="ghost" size="sm" className="mt-4 w-full justify-between px-0 hover:bg-transparent hover:text-emerald">
                  <span>View Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

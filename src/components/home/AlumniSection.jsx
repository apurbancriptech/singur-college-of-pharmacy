import { ArrowRight, UserPlus } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function AlumniSection() {
  const { alumni: alumniProfiles } = useSiteData();
  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Alumni Network"
            title="Connecting Graduates Across Healthcare & Industry"
            subtitle="Our alumni community fosters mentorship, career guidance, and lifelong institutional pride."
          />
          <Button to="/alumni" variant="secondary" className="shrink-0">
            <UserPlus className="w-4 h-4" />
            Alumni Registration
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {alumniProfiles.map((al) => (
            <div
              key={al.id}
              className="bg-white rounded-2xl border border-line p-6 shadow-sm hover:shadow-card transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={al.image}
                  alt={al.name}
                  loading="lazy"
                  className="w-14 h-14 rounded-full object-cover border border-line"
                />
                <div>
                  <h3 className="text-base font-bold text-navy">{al.name}</h3>
                  <p className="text-xs font-semibold text-emerald">{al.role}</p>
                  <p className="text-[11px] text-ink-muted">{al.batch}</p>
                </div>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{al.story}</p>
              <p className="mt-3 text-xs font-medium text-navy">{al.organization}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

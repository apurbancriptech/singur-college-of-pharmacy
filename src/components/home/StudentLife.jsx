import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function StudentLife() {
  const { studentLife: studentLifeItems } = useSiteData();
  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Campus Culture"
            title="Vibrant Student Life Beyond Academics"
            subtitle="Cultural celebrations, NSS community health camps, sports tournaments, and scientific clubs."
          />
          <Button to="/student-life" variant="outline" className="shrink-0">
            Explore Student Life
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {studentLifeItems.map((item) => (
            <div
              key={item.title}
              className="group bg-white rounded-2xl border border-line overflow-hidden shadow-sm hover:shadow-card-hover transition-all"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                  {item.category}
                </span>
                <h3 className="text-base font-bold text-navy mt-1">{item.title}</h3>
                <p className="text-xs text-ink-muted mt-2 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

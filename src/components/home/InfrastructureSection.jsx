import { ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function InfrastructureSection() {
  const { facilities: facilitiesData } = useSiteData();
  const featured = facilitiesData.slice(0, 6);

  return (
    <section className="section-padding bg-navy-dark text-white">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Campus & Infrastructure"
            title="Modern Laboratories, Libraries & Student Amenities"
            subtitle="Designed to meet statutory pharmaceutical education standards while fostering a vibrant learning environment."
            light
          />
          <Button to="/infrastructure" variant="gold" className="shrink-0">
            Explore Campus
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((fac) => (
            <div
              key={fac.id}
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10"
            >
              <img
                src={fac.image}
                alt={fac.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-gold mb-1">
                  {fac.category}
                </span>
                <h3 className="text-lg font-bold text-white">{fac.title}</h3>
                <p className="mt-1.5 text-xs text-navy-100 line-clamp-2">{fac.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

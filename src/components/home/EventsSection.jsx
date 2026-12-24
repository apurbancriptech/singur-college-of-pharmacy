import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import { formatDate } from '../../utils/helpers';
import SectionHeading from '../common/SectionHeading';

export default function EventsSection() {
  const { events: eventsData } = useSiteData();
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Academic Calendar"
            title="Upcoming Events & Symposia"
            subtitle="Workshops, scientific conferences, and alumni conclaves scheduled at SIPS."
          />
          <Link
            to="/news-events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-navy shrink-0"
          >
            View All Events
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {eventsData.map((evt) => (
            <div
              key={evt.id}
              className="rounded-2xl border border-line overflow-hidden bg-surface hover:bg-white hover:shadow-card-hover transition-all flex flex-col"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={evt.image}
                  alt={evt.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-gold text-navy-dark text-xs font-bold">
                  {evt.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs text-ink-muted mb-2">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald" />
                      {formatDate(evt.date)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald" />
                      {evt.location}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{evt.title}</h3>
                  <p className="text-sm text-ink-muted mt-2">{evt.description}</p>
                </div>
                <Link
                  to="/news-events"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald hover:text-navy"
                >
                  Event Details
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

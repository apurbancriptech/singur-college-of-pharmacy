import { Calendar, MapPin } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { formatDate } from '../utils/helpers';

export default function NewsEvents() {
  const { news: newsData, events: eventsData } = useSiteData();
  const breadcrumbs = [{ label: 'News & Events', path: '/news-events' }];

  return (
    <>
      <SEO
        title="News & Events"
        description="Latest campus news, national seminars, workshops, and upcoming events at SIPS."
        path="/news-events"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Campus Updates"
        title="News & Upcoming Events"
        subtitle="Highlights from recent academic activities, community camps, and upcoming symposia."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-navy mb-6">Latest News</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsData.map((n) => (
              <article key={n.id} className="rounded-2xl border border-line bg-surface overflow-hidden">
                <img src={n.image} alt={n.title} className="w-full h-48 object-cover" />
                <div className="p-5 bg-white">
                  <div className="flex items-center justify-between text-xs text-ink-muted mb-2">
                    <span className="font-bold text-emerald">{n.category}</span>
                    <span>{formatDate(n.date)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-navy">{n.title}</h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{n.content}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-navy mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {eventsData.map((evt) => (
              <div key={evt.id} className="rounded-2xl border border-line bg-white overflow-hidden">
                <img src={evt.image} alt={evt.title} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                    {evt.category}
                  </span>
                  <h3 className="text-lg font-bold text-navy mt-1">{evt.title}</h3>
                  <div className="mt-2 space-y-1 text-xs text-ink-muted">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald" />
                      {formatDate(evt.date)}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald" />
                      {evt.location}
                    </p>
                  </div>
                  <p className="text-sm text-ink-muted mt-3">{evt.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

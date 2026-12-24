import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import { formatDate } from '../../utils/helpers';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function NewsSection() {
  const { news: newsData } = useSiteData();
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Latest News"
            title="Campus Announcements & Academic Highlights"
            subtitle="Stay updated with recent seminars, industrial visits, and community healthcare initiatives."
          />
          <Button to="/news-events" variant="outline" className="shrink-0">
            View All News
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsData.map((item) => (
            <article
              key={item.id}
              className="group bg-surface rounded-2xl border border-line overflow-hidden hover:bg-white hover:shadow-card-hover transition-all flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-navy text-white text-[11px] font-semibold">
                  {item.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-ink-muted mb-2">
                    <Calendar className="w-3.5 h-3.5 text-emerald" />
                    <span>{formatDate(item.date)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-navy group-hover:text-emerald transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{item.excerpt}</p>
                </div>
                <Link
                  to="/news-events"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald hover:text-navy"
                >
                  Read More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

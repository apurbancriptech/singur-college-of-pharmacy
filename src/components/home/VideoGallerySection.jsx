import { useState } from 'react';
import { Play, X, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function VideoGallerySection() {
  const [activeVideo, setActiveVideo] = useState(null);
  const { videos: videoGalleryData } = useSiteData();

  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Video Showcase"
            title="Virtual Campus Tour & Academic Reels"
            subtitle="Experience our laboratories, faculty demonstrations, and student stories in motion."
          />
          <Button to="/video-gallery" variant="outline" className="shrink-0">
            All Videos
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videoGalleryData.map((vid) => (
            <div
              key={vid.id}
              className="group rounded-2xl border border-line overflow-hidden bg-surface hover:shadow-card-hover transition-all"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(vid)}
                className="relative block w-full h-48 overflow-hidden text-left"
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-navy-dark/40 group-hover:bg-navy-dark/55 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gold text-navy-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-white text-[11px] font-medium">
                  {vid.duration}
                </span>
              </button>
              <div className="p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                  {vid.category}
                </span>
                <h3 className="text-base font-bold text-navy mt-1">{vid.title}</h3>
                <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">{vid.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-[90] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-navy-dark rounded-2xl overflow-hidden max-w-3xl w-full border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-white">
              <h4 className="text-sm font-bold truncate pr-4">{activeVideo.title}</h4>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, ArrowRight } from 'lucide-react';
import { useSiteData } from '../../context/DataContext';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const galleryCats = ['All', 'Campus', 'Laboratories', 'Events', 'Students', 'Sports', 'Industrial Visits'];

export default function GallerySection() {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const { photos: photoGalleryData } = useSiteData();

  const filtered =
    category === 'All'
      ? photoGalleryData
      : photoGalleryData.filter((p) => p.category === category);

  const openLightbox = (idx) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImg = () => setLightboxIdx((i) => (i > 0 ? i - 1 : filtered.length - 1));
  const nextImg = () => setLightboxIdx((i) => (i < filtered.length - 1 ? i + 1 : 0));

  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Photo Gallery"
            title="Life & Laboratories at SIPS"
            subtitle="Explore moments from our academic laboratories, campus spaces, industrial visits, and student events."
          />
          <Button to="/photo-gallery" variant="outline" className="shrink-0">
            Full Photo Gallery
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-7">
          {galleryCats.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-emerald text-white'
                  : 'bg-white text-ink-muted border border-line hover:text-navy'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openLightbox(idx)}
              className="group relative block w-full rounded-xl overflow-hidden border border-line bg-white break-inside-avoid focus:outline-none focus:ring-2 focus:ring-emerald"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/60 transition-colors flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 text-left">
                <div className="self-end w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                    {item.category}
                  </span>
                  <p className="text-xs font-semibold text-white mt-0.5">{item.title}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && filtered[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[90] bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevImg();
            }}
            aria-label="Previous image"
            className="absolute left-4 sm:left-8 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="max-w-4xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightboxIdx].image}
              alt={filtered[lightboxIdx].title}
              className="max-h-[78vh] mx-auto rounded-xl object-contain"
            />
            <p className="text-white font-semibold mt-3 text-sm">
              {filtered[lightboxIdx].title}{' '}
              <span className="text-gold">({filtered[lightboxIdx].category})</span>
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextImg();
            }}
            aria-label="Next image"
            className="absolute right-4 sm:right-8 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}

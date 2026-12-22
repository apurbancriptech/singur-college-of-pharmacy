import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Star, Quote } from 'lucide-react';
import { testimonialsData } from '../../data/testimonials';
import SectionHeading from '../common/SectionHeading';

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-navy text-white">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Student Voices"
          title="What Our Students Say"
          subtitle="Reflections from D.Pharm and B.Pharm learners on laboratory mentoring, faculty support, and campus growth."
          align="center"
          light
          className="mb-12"
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={24}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonialsData.map((t) => (
            <SwiperSlide key={t.id} className="h-auto">
              <div className="h-full bg-white/10 border border-white/15 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-7 h-7 text-gold opacity-80" />
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 text-gold fill-gold" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-navy-100 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="w-11 h-11 rounded-full object-cover border border-gold/50"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-gold-light">
                      {t.course} • {t.batch}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

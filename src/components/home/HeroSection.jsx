import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { ArrowRight, FileDown, Sparkles } from 'lucide-react';
import { heroSlides, institutionInfo } from '../../data/institution';
import Button from '../common/Button';

export default function HeroSection() {
  return (
    <section className="relative bg-navy-dark text-white overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="w-full"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative min-h-[420px] sm:min-h-[470px] lg:min-h-[500px] flex items-center">
              <img
                src={slide.image}
                alt={slide.alt}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/55"
                aria-hidden="true"
              />

              <div className="container-custom relative z-10 py-10 sm:py-14 pb-14 sm:pb-16">
                <div className="max-w-6xl">
                  {institutionInfo.admissionsOpen && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold-light text-xs font-semibold uppercase tracking-wider mb-3.5">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      <span>{slide.badge}</span>
                    </div>
                  )}

                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.12] text-white">
                    {slide.headline}
                  </h1>

                  <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-navy-100 leading-relaxed max-w-2xl">
                    {slide.subtext}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Button to="/courses" variant="gold" size="lg">
                      Explore Our Courses
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                    <Button to="/admission" variant="secondary" size="lg">
                      Apply for Admission
                    </Button>
                    <Button to="/downloads" variant="outlineWhite" size="lg">
                      <FileDown className="w-4 h-4" />
                      Download Prospectus
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

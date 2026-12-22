import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutContent, institutionInfo } from '../../data/institution';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function AboutSection() {
  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card-hover border border-line aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80"
                alt="Singur Institute of Pharmaceutical Sciences academic campus"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="hidden sm:block absolute -bottom-6 -right-4 w-56 rounded-xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=600&q=80"
                alt="Students performing pharmaceutical practicals"
                loading="lazy"
                className="w-full h-36 object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:top-5 sm:-left-5 bg-navy text-white px-5 py-3.5 rounded-xl shadow-lg">
              <span className="block text-xs uppercase tracking-wider text-gold font-bold">
                Singur, Hooghly
              </span>
              <span className="block text-sm font-semibold mt-0.5">
                {institutionInfo.shortName} Academic Campus
              </span>
            </div>
          </motion.div>

          {/* Right Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="About the Institution"
              title="Cultivating Ethical & Industry-Ready Pharmacy Professionals"
              subtitle={aboutContent.history}
            />

            <div className="mt-6 p-4 rounded-xl bg-surface border border-line">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald mb-1">
                Our Vision
              </p>
              <p className="text-sm text-ink leading-relaxed">{aboutContent.vision}</p>
            </div>

            <ul className="mt-6 space-y-2.5">
              {aboutContent.mission.slice(0, 3).map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about" variant="primary">
                Discover Our Institution
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/vision-mission" variant="outline">
                Vision & Mission
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

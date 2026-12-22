import { useRef } from 'react';
import { useInView } from 'framer-motion';
import { statisticsData } from '../../data/institution';
import { useCounter } from '../../hooks/useCounter';

function StatItem({ item, inView }) {
  const count = useCounter(item.value, inView);
  return (
    <div className="text-center p-5 rounded-2xl bg-white/5 border border-white/10">
      <div className="text-3xl sm:text-4xl font-extrabold text-gold font-heading">
        {count}
        {item.suffix}
      </div>
      <div className="mt-1.5 text-sm font-medium text-white">{item.label}</div>
      <div className="mt-1 text-[10px] uppercase tracking-wider text-navy-100/70">
        {item.note} Placeholder
      </div>
    </div>
  );
}

export default function StatisticsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-16 bg-navy text-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              College at a Glance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Academic Scale & Institutional Footprint
            </h2>
          </div>
          <p className="text-xs text-navy-100 max-w-md">
            Note: Figures below are clearly marked sample placeholders managed centrally in{' '}
            <code className="text-gold-light">src/data/institution.js</code> pending official verification.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {statisticsData.map((item) => (
            <StatItem key={item.id} item={item} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

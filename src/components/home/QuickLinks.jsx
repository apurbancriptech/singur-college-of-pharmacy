import { Link } from 'react-router-dom';
import {
  GraduationCap,
  FileDown,
  Bell,
  CalendarDays,
  UserCheck,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { quickAccessLinks } from '../../data/navigation';

const iconMap = {
  GraduationCap,
  FileDown,
  Bell,
  CalendarDays,
  UserCheck,
  Award,
};

export default function QuickLinks() {
  return (
    <section aria-label="Quick Access Navigation" className="relative z-20 -mt-8 sm:-mt-10 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {quickAccessLinks.map((item) => {
            const Icon = iconMap[item.icon] || GraduationCap;
            return (
              <Link
                key={item.id}
                to={item.path}
                className="group bg-white rounded-xl border border-line p-4 shadow-card hover:shadow-card-hover hover:border-emerald/40 transition-all duration-200 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-navy-50 text-navy flex items-center justify-center group-hover:bg-emerald group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-muted opacity-0 group-hover:opacity-100 group-hover:text-emerald transition-opacity" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy group-hover:text-emerald transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-ink-muted mt-0.5">{item.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

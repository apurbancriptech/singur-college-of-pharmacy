import { useState, useMemo } from 'react';
import { GraduationCap, Mail, BookOpen, Search } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';

export default function Faculty() {
  const [selectedDept, setSelectedDept] = useState('All');
  const [search, setSearch] = useState('');
  const { faculty: facultyData, facultyDepartments: managedDepts } = useSiteData();

  const deptFilters = useMemo(() => {
    const base = (managedDepts || []).map((d) => d.name);
    const dynamic = facultyData.map((f) => f.department).filter(Boolean);
    return ['All', ...new Set([...base, ...dynamic])];
  }, [managedDepts, facultyData]);

  const breadcrumbs = [{ label: 'Faculty', path: '/faculty' }];

  const filtered = useMemo(() => {
    return facultyData.filter((f) => {
      const matchDept = selectedDept === 'All' || f.department === selectedDept;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.specialization.toLowerCase().includes(q) ||
        f.department.toLowerCase().includes(q);
      return matchDept && matchSearch;
    });
  }, [facultyData, selectedDept, search]);

  return (
    <>
      <SEO
        title="Faculty Directory"
        description="Meet our qualified pharmacy faculty members, professors, and researchers across all departments."
        path="/faculty"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Academic Team"
        title="Faculty Directory"
        subtitle="Experienced educators and researchers dedicated to pharmaceutical excellence and student mentorship."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {deptFilters.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                    selectedDept === dept
                      ? 'bg-navy text-white'
                      : 'bg-surface text-ink-muted border border-line hover:text-navy'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search faculty or specialization..."
                className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-line bg-surface overflow-hidden flex flex-col hover:bg-white hover:shadow-card-hover transition-all"
              >
                <div className="aspect-square overflow-hidden bg-navy-50">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                      {member.department}
                    </span>
                    <h2 className="text-base font-bold text-navy mt-1">{member.name}</h2>
                    <p className="text-xs font-medium text-ink-muted">{member.designation}</p>

                    <div className="mt-3 space-y-1.5 text-xs text-ink-muted">
                      <p className="flex items-center gap-1.5 text-navy font-medium">
                        <GraduationCap className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                        <span>{member.qualification}</span>
                      </p>
                      <p className="flex items-start gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-emerald shrink-0 mt-0.5" />
                        <span>{member.specialization}</span>
                      </p>
                      <p className="text-[11px] pt-1">
                        Exp: {member.experience}
                      </p>
                    </div>
                  </div>

                  <a
                    href={`mailto:${member.email}`}
                    className="mt-4 pt-3 border-t border-line inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-emerald"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{member.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

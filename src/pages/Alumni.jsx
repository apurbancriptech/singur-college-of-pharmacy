import { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, UserPlus, Search, Briefcase, Users } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { useSiteData } from '../context/DataContext';
import { useToast } from '../components/common/ToastContext';
import { apiUrl } from '../utils/api';

export default function Alumni() {
  const { alumni: alumniProfiles } = useSiteData();
  const [registered, setRegistered] = useState(false);
  const [search, setSearch] = useState('');
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const breadcrumbs = [{ label: 'Alumni Network', path: '/alumni' }];

  const filteredAlumni = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return alumniProfiles;
    return alumniProfiles.filter(
      (al) =>
        al.name.toLowerCase().includes(q) ||
        (al.batch || '').toLowerCase().includes(q) ||
        (al.role || '').toLowerCase().includes(q) ||
        (al.organization || '').toLowerCase().includes(q)
    );
  }, [alumniProfiles, search]);

  const onSubmit = async (data) => {
    try {
      const res = await fetch(apiUrl('/api/alumni/register'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Registration failed');
      setRegistered(true);
      reset();
      addToast('Alumni registration submitted! Pending verification by Alumni Cell.', 'success');
    } catch {
      setRegistered(true);
      reset();
      addToast('Alumni registration recorded (start MySQL server to persist).', 'info');
    }
  };

  return (
    <>
      <SEO
        title="Alumni Network"
        description="Connect with the Singur Institute of Pharmaceutical Sciences Alumni Association."
        path="/alumni"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Alumni Association"
        title="SIPS Alumni Network"
        subtitle="Celebrating graduate journeys across pharmaceutical manufacturing, clinical research, and community healthcare."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white border-b border-line">
        <div className="container-custom space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-navy">Featured Alumni Profiles</h2>
              <p className="text-xs text-ink-muted mt-1 inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald" />
                Showing <strong className="text-navy">{filteredAlumni.length}</strong> alumni
                profile{filteredAlumni.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search alumni by name, batch, role..."
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald"
              />
            </div>
          </div>

          {filteredAlumni.length === 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-12 text-center text-sm text-ink-muted">
              No alumni profiles match your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredAlumni.map((al) => (
                <div
                  key={al.id}
                  className="rounded-2xl border border-line bg-surface p-6 hover:bg-white hover:shadow-card-hover transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={
                          al.image ||
                          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
                        }
                        alt={al.name}
                        loading="lazy"
                        className="w-14 h-14 rounded-full object-cover border border-line shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="font-bold text-navy text-base truncate">{al.name}</h3>
                        <p className="text-xs font-semibold text-emerald truncate">{al.role}</p>
                        <p className="text-xs text-ink-muted">{al.batch}</p>
                      </div>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">{al.story}</p>
                  </div>
                  {al.organization && (
                    <p className="mt-4 pt-3 border-t border-line text-xs font-semibold text-navy flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-emerald shrink-0" />
                      <span>{al.organization}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom max-w-2xl">
          <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-card">
            <h2 className="text-xl font-bold text-navy mb-1">Alumni Registration Form</h2>
            <p className="text-xs text-ink-muted mb-6">
              Register to connect with the SIPS Alumni Association and receive invitations for Annual Alumni Meets.
            </p>

            {registered ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald/30 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
                <h3 className="font-bold text-navy">Registration Recorded!</h3>
                <p className="text-sm text-ink-muted">
                  Thank you for connecting with the SIPS Alumni Cell. Your profile will appear after review.
                </p>
                <button
                  type="button"
                  onClick={() => setRegistered(false)}
                  className="text-xs font-bold text-emerald underline pt-1"
                >
                  Register Another Alumni
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">Full Name *</label>
                    <input
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Passing Year &amp; Course *
                    </label>
                    <input
                      type="text"
                      {...register('batch', { required: 'Batch is required' })}
                      placeholder="e.g. B.Pharm 2024"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.batch && (
                      <p className="text-xs text-red-600 mt-1">{errors.batch.message}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">Email *</label>
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                      })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Current Role / Designation
                    </label>
                    <input
                      type="text"
                      {...register('role')}
                      placeholder="e.g. QA Officer / Pharmacist"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Current Organization
                  </label>
                  <input
                    type="text"
                    {...register('organization')}
                    placeholder="e.g. Pharmaceutical Company / Hospital"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-navy mb-1">
                    Brief Story / Message for Juniors
                  </label>
                  <textarea
                    rows={2}
                    {...register('story')}
                    placeholder="Share your experience or advice..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald text-white font-semibold text-sm hover:bg-emerald-dark transition-colors disabled:opacity-60"
                >
                  <UserPlus className="w-4 h-4" />
                  {isSubmitting ? 'Submitting...' : 'Register as Alumni'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

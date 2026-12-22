import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, UserPlus } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { alumniProfiles } from '../data/testimonials';
import { useToast } from '../components/common/ToastContext';

export default function Alumni() {
  const [registered, setRegistered] = useState(false);
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const breadcrumbs = [{ label: 'Alumni Network', path: '/alumni' }];

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 500));
    setRegistered(true);
    reset();
    addToast('Alumni registration submitted! Welcome to the SIPS Alumni Association.', 'success');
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
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-navy mb-6">Featured Alumni Profiles (Sample)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alumniProfiles.map((al) => (
              <div key={al.id} className="rounded-2xl border border-line bg-surface p-6">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={al.image}
                    alt={al.name}
                    className="w-14 h-14 rounded-full object-cover border border-line"
                  />
                  <div>
                    <h3 className="font-bold text-navy text-base">{al.name}</h3>
                    <p className="text-xs font-semibold text-emerald">{al.role}</p>
                    <p className="text-xs text-ink-muted">{al.batch}</p>
                  </div>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed">{al.story}</p>
                <p className="mt-3 text-xs font-semibold text-navy">{al.organization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-custom max-w-2xl">
          <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-card">
            <h2 className="text-xl font-bold text-navy mb-1">Alumni Registration Form</h2>
            <p className="text-xs text-ink-muted mb-6">
              Register to receive invitations for Annual Alumni Meets and mentorship programs.
            </p>

            {registered ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald/30 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
                <h3 className="font-bold text-navy">Registration Recorded!</h3>
                <p className="text-sm text-ink-muted">
                  Thank you for connecting with the SIPS Alumni Cell.
                </p>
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
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Passing Year & Course *
                    </label>
                    <input
                      type="text"
                      {...register('batch', { required: 'Batch is required' })}
                      placeholder="e.g. B.Pharm 2024"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.batch && <p className="text-xs text-red-600 mt-1">{errors.batch.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">Email *</label>
                    <input
                      type="email"
                      {...register('email', { required: 'Email is required' })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Current Organization / Role
                    </label>
                    <input
                      type="text"
                      {...register('organization')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald text-white font-semibold text-sm hover:bg-emerald-dark transition-colors"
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

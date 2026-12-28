import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { institutionInfo } from '../../data/institution';
import { coursesData } from '../../data/courses';
import { useToast } from '../common/ToastContext';
import SectionHeading from '../common/SectionHeading';
import { apiUrl } from '../../utils/api';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [enquiryId, setEnquiryId] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      const res = await fetch(apiUrl('/api/contacts'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(result.message || 'Failed to submit enquiry. Please try again.');
      }
      setEnquiryId(result.id || null);
      setSubmitted(true);
      reset();
      addToast('Enquiry submitted & saved! Our Admission Cell will contact you shortly.', 'success');
    } catch (err) {
      const msg = err.message || 'Unable to connect to the server. Please try again.';
      setSubmitError(msg);
      addToast(msg, 'error');
    }
  };

  return (
    <section className="section-padding bg-surface">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact & Admission Enquiry"
          subtitle="Reach out to our Admission Cell for counseling, campus visits, or academic information."
          align="center"
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-line p-6 shadow-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Campus Address</h3>
                  <p className="text-sm text-ink-muted mt-0.5">{institutionInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Phone & Admission Helpline</h3>
                  <p className="text-sm text-ink-muted mt-0.5">
                    Office: {institutionInfo.phone} <br />
                    Admissions: {institutionInfo.admissionHelpline}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Official Email</h3>
                  <p className="text-sm text-ink-muted mt-0.5">{institutionInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-navy">Office Hours</h3>
                  <p className="text-sm text-ink-muted mt-0.5">{institutionInfo.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-line shadow-sm h-64 bg-white">
              <iframe
                title="Singur Institute of Pharmaceutical Sciences Location"
                src={institutionInfo.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-card">
            <h3 className="text-xl font-bold text-navy mb-1">Send an Admission Enquiry</h3>
            <p className="text-sm text-ink-muted mb-6">
              Fill in your details below. Fields marked with * are required.
            </p>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald/30 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald mx-auto" />
                <h4 className="text-lg font-bold text-navy">Enquiry Received!</h4>
                {enquiryId && (
                  <p className="inline-block px-3 py-1 rounded-full bg-white border border-emerald/30 text-xs font-bold text-emerald">
                    Enquiry Reference #{enquiryId}
                  </p>
                )}
                <p className="text-sm text-ink-muted">
                  Thank you for contacting {institutionInfo.name}. Our Admission Counselor will reach out within 1 working day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEnquiryId(null);
                  }}
                  className="text-xs font-bold text-emerald underline"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                {submitError && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {submitError}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('name', { required: 'Full name is required' })}
                      placeholder="e.g. Anirban Ghosh"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.name && (
                      <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Enter a valid email address',
                        },
                      })}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone', {
                        required: 'Phone number is required',
                        minLength: { value: 10, message: 'Enter a valid 10-digit number' },
                      })}
                      placeholder="+91 98300 XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1.5">
                      Interested Course *
                    </label>
                    <select
                      {...register('course', { required: 'Please select a course' })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm bg-white focus:outline-none focus:border-emerald"
                    >
                      <option value="">Select Program</option>
                      {coursesData.map((c) => (
                        <option key={c.id} value={c.code}>
                          {c.name} ({c.code})
                        </option>
                      ))}
                    </select>
                    {errors.course && (
                      <p className="text-xs text-red-600 mt-1">{errors.course.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-navy mb-1.5">
                    Message / Query *
                  </label>
                  <textarea
                    rows={4}
                    {...register('message', { required: 'Please enter your message' })}
                    placeholder="Ask about eligibility, fee structure, hostel, or campus visit..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-line text-sm focus:outline-none focus:border-emerald"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-lg bg-emerald text-white font-semibold text-sm hover:bg-emerald-dark transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

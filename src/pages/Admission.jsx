import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckCircle2, FileText, Send } from 'lucide-react';
import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import { coursesData } from '../data/courses';
import { useToast } from '../components/common/ToastContext';
import { apiUrl } from '../utils/api';

export default function Admission() {
  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const { addToast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const breadcrumbs = [{ label: 'Admissions', path: '/admission' }];

  const onSubmit = async (data) => {
    setSubmitError('');
    try {
      const res = await fetch(apiUrl('/api/admissions'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(result.message || 'Submission failed. Please check your details and try again.');
      }
      setApplicationId(result.id || null);
      setSubmitted(true);
      reset();
      addToast('Application submitted & saved to Admission Cell!', 'success');
    } catch (err) {
      const msg = err.message || 'Unable to connect to the server. Please try again.';
      setSubmitError(msg);
      addToast(msg, 'error');
    }
  };

  return (
    <>
      <SEO
        title="Admissions 2026–27"
        description="Apply online for D.Pharm, B.Pharm, and M.Pharm admissions at Singur Institute of Pharmaceutical Sciences."
        path="/admission"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Admissions 2026–27"
        title="Admission Procedure & Online Application"
        subtitle="Transparent, merit-based admission guidelines for Diploma, Undergraduate, and Postgraduate Pharmacy programs."
        breadcrumbs={breadcrumbs}
      />

      <section className="section-padding bg-white">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Process & Documents */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-navy mb-4">Step-by-Step Admission Process</h2>
              <ol className="space-y-4">
                {[
                  {
                    step: '01',
                    title: 'Online Enquiry / Form Submission',
                    desc: 'Submit your academic details via the online form or collect the prospectus from the Singur campus.',
                  },
                  {
                    step: '02',
                    title: 'Eligibility & Rank Verification',
                    desc: 'Counseling based on 10+2 PCB/PCM marks and WBJEE / state counseling guidelines.',
                  },
                  {
                    step: '03',
                    title: 'Document Verification',
                    desc: 'Submit original marksheets, admit cards, identity proof, and category certificates for verification.',
                  },
                  {
                    step: '04',
                    title: 'Fee Payment & Enrollment',
                    desc: 'Confirm your seat by completing semester fee formalities and anti-ragging undertaking.',
                  },
                ].map((item) => (
                  <li key={item.step} className="flex items-start gap-4 p-4 rounded-xl bg-surface border border-line">
                    <span className="w-9 h-9 rounded-lg bg-navy text-gold font-bold text-sm flex items-center justify-center shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-navy text-base">{item.title}</h3>
                      <p className="text-xs text-ink-muted mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald" />
                Required Documents Checklist
              </h3>
              <ul className="space-y-2 text-sm text-ink-muted">
                {[
                  '10th & 12th Marksheets and Certificates (Original + 2 Photocopies)',
                  'WBJEE / JEE Main / GPAT Rank Card & Allotment Letter (if applicable)',
                  'Aadhaar Card & Recent Passport-size Photographs (6 copies)',
                  'School Leaving / Transfer & Migration Certificate',
                  'SC / ST / OBC / EWS / Domicile Certificate (if applicable)',
                ].map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button to="/fee-structure" variant="outline" size="sm">
                  View Fee Structure
                </Button>
                <Button to="/scholarship" variant="outline" size="sm">
                  Scholarships
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Application Form */}
          <div className="lg:col-span-6 bg-surface rounded-2xl border border-line p-6 sm:p-8 shadow-card">
            <h2 className="text-xl font-bold text-navy mb-1">Online Admission Application Form</h2>
            <p className="text-xs text-ink-muted mb-6">
              Complete all required fields (*) below. Your application is submitted directly to the SIPS Admission Cell.
            </p>

            {submitted ? (
              <div className="p-8 rounded-xl bg-white border border-emerald/30 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald mx-auto" />
                <h3 className="text-lg font-bold text-navy">Application Submitted Successfully!</h3>
                {applicationId && (
                  <p className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald/30 text-xs font-bold text-emerald">
                    Application Reference #{applicationId}
                  </p>
                )}
                <p className="text-sm text-ink-muted">
                  Our Admission Cell will contact you with counseling dates and document verification details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setApplicationId(null);
                  }}
                  className="text-xs font-bold text-emerald underline"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
                {submitError && (
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {submitError}
                  </div>
                )}
                {/* 1. Personal Details */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald border-b border-line pb-2">
                    1. Applicant Personal Details
                  </h3>
                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Applicant Full Name *
                    </label>
                    <input
                      type="text"
                      {...register('fullName', { required: 'Applicant name is required' })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      placeholder="Enter full name as per 10th marksheet"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Date of Birth *
                      </label>
                      <input
                        type="date"
                        {...register('dob', { required: 'Date of birth is required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      />
                      {errors.dob && (
                        <p className="text-xs text-red-600 mt-1">{errors.dob.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">Gender *</label>
                      <select
                        {...register('gender', { required: 'Select gender' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && (
                        <p className="text-xs text-red-600 mt-1">{errors.gender.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Category *
                      </label>
                      <select
                        {...register('category', { required: 'Select category' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Select</option>
                        <option value="General">General</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                        <option value="OBC-A">OBC-A</option>
                        <option value="OBC-B">OBC-B</option>
                        <option value="EWS">EWS</option>
                      </select>
                      {errors.category && (
                        <p className="text-xs text-red-600 mt-1">{errors.category.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Father&apos;s / Guardian&apos;s Name *
                      </label>
                      <input
                        type="text"
                        {...register('fatherName', { required: "Father's/Guardian's name is required" })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="Enter father's or guardian's name"
                      />
                      {errors.fatherName && (
                        <p className="text-xs text-red-600 mt-1">{errors.fatherName.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Mother&apos;s Name
                      </label>
                      <input
                        type="text"
                        {...register('motherName')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="Enter mother's name"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Contact & Address */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald border-b border-line pb-2">
                    2. Contact &amp; Address Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">Email *</label>
                      <input
                        type="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' },
                        })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="student@example.com"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Applicant Mobile *
                      </label>
                      <input
                        type="tel"
                        {...register('phone', {
                          required: 'Mobile number is required',
                          minLength: { value: 10, message: 'Enter 10-digit mobile' },
                        })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="+91 98XXXXXXXX"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Guardian Mobile Number
                      </label>
                      <input
                        type="tel"
                        {...register('guardianPhone')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="+91 98XXXXXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        {...register('pinCode', {
                          required: 'PIN code is required',
                          pattern: { value: /^\d{6}$/, message: 'Enter 6-digit PIN code' },
                        })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="e.g. 712409"
                      />
                      {errors.pinCode && (
                        <p className="text-xs text-red-600 mt-1">{errors.pinCode.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Residential Address *
                    </label>
                    <input
                      type="text"
                      {...register('address', { required: 'Residential address is required' })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      placeholder="House / Street / Village / Post Office"
                    />
                    {errors.address && (
                      <p className="text-xs text-red-600 mt-1">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        City / District *
                      </label>
                      <input
                        type="text"
                        {...register('city', { required: 'City/District is required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="e.g. Hooghly"
                      />
                      {errors.city && (
                        <p className="text-xs text-red-600 mt-1">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">State *</label>
                      <input
                        type="text"
                        defaultValue="West Bengal"
                        {...register('state', { required: 'State is required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      />
                      {errors.state && (
                        <p className="text-xs text-red-600 mt-1">{errors.state.message}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Academic & Entrance Details */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald border-b border-line pb-2">
                    3. Academic &amp; Program Details
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Program Applying For *
                      </label>
                      <select
                        {...register('program', { required: 'Select a program' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Choose Program</option>
                        {coursesData.map((c) => (
                          <option key={c.id} value={c.code}>
                            {c.name} ({c.code})
                          </option>
                        ))}
                      </select>
                      {errors.program && (
                        <p className="text-xs text-red-600 mt-1">{errors.program.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Admission Mode / Quota *
                      </label>
                      <select
                        {...register('admissionMode', { required: 'Select admission mode' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Select Mode</option>
                        <option value="WBJEE Counseling">WBJEE Counseling</option>
                        <option value="Direct / Management Quota">Direct / Management Quota</option>
                        <option value="B.Pharm Lateral Entry (JELET)">B.Pharm Lateral Entry (JELET)</option>
                        <option value="GPAT / PG Admission">GPAT / PG Admission</option>
                      </select>
                      {errors.admissionMode && (
                        <p className="text-xs text-red-600 mt-1">{errors.admissionMode.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        10th Percentage / CGPA *
                      </label>
                      <input
                        type="text"
                        {...register('tenthPercentage', { required: '10th marks are required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="e.g. 82%"
                      />
                      {errors.tenthPercentage && (
                        <p className="text-xs text-red-600 mt-1">{errors.tenthPercentage.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        10+2 Qualifying Board *
                      </label>
                      <select
                        {...register('board', { required: 'Select board' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Select Board</option>
                        <option value="WBCHSE">WBCHSE</option>
                        <option value="CBSE">CBSE</option>
                        <option value="ISC">ISC</option>
                        <option value="Other State Board">Other Recognized Board</option>
                      </select>
                      {errors.board && (
                        <p className="text-xs text-red-600 mt-1">{errors.board.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        10+2 Stream *
                      </label>
                      <select
                        {...register('stream', { required: 'Select stream' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="">Select</option>
                        <option value="PCB">PCB (Physics, Chem, Bio)</option>
                        <option value="PCM">PCM (Physics, Chem, Math)</option>
                        <option value="PCMB">PCMB</option>
                      </select>
                      {errors.stream && (
                        <p className="text-xs text-red-600 mt-1">{errors.stream.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        10+2 Aggregate (%) *
                      </label>
                      <input
                        type="text"
                        {...register('percentage', { required: 'Percentage is required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="e.g. 78%"
                      />
                      {errors.percentage && (
                        <p className="text-xs text-red-600 mt-1">{errors.percentage.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Passing Year *
                      </label>
                      <input
                        type="text"
                        {...register('passingYear', { required: 'Passing year is required' })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                        placeholder="e.g. 2026"
                      />
                      {errors.passingYear && (
                        <p className="text-xs text-red-600 mt-1">{errors.passingYear.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Entrance Exam &amp; Rank / Score (WBJEE / JEE Main / GPAT — if applicable)
                    </label>
                    <input
                      type="text"
                      {...register('entranceRank')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      placeholder="e.g. WBJEE Rank 14520 (Optional)"
                    />
                  </div>
                </div>

                {/* 4. Campus Preferences & Declaration */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald border-b border-line pb-2">
                    4. Campus Facilities &amp; Declaration
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        Hostel Facility Required?
                      </label>
                      <select
                        {...register('hostelRequired')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="No">No (Day Scholar)</option>
                        <option value="Yes - Boys Hostel">Yes (Boys Hostel)</option>
                        <option value="Yes - Girls Hostel">Yes (Girls Hostel)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy mb-1">
                        College Bus / Transport Required?
                      </label>
                      <select
                        {...register('transportRequired')}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      >
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy mb-1">
                      Additional Remarks / Scholarship Query
                    </label>
                    <textarea
                      rows={2}
                      {...register('remarks')}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-line bg-white text-sm focus:outline-none focus:border-emerald"
                      placeholder="Mention SVMCM / Student Credit Card enquiry or any questions..."
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-ink-muted cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('declaration', {
                          required: 'Please accept the declaration to submit',
                        })}
                        className="mt-0.5 rounded border-line text-emerald focus:ring-emerald"
                      />
                      <span>
                        I hereby declare that the information provided above is true and accurate to the best of my knowledge, and I authorize the SIPS Admission Cell to contact me regarding admission counseling. *
                      </span>
                    </label>
                    {errors.declaration && (
                      <p className="text-xs text-red-600 mt-1">{errors.declaration.message}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald text-white font-semibold text-sm hover:bg-emerald-dark transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Submitting Application...' : 'Submit Admission Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

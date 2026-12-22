import { Calendar, FileDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { institutionInfo } from '../../data/institution';
import Button from '../common/Button';

export default function AdmissionSection() {
  return (
    <section className="section-padding bg-navy text-white relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-bold uppercase tracking-wider mb-4">
              Admissions {institutionInfo.academicSession}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Begin Your Journey in Pharmaceutical Sciences at SIPS
            </h2>
            <p className="mt-4 text-base text-navy-100 leading-relaxed max-w-2xl">
              Applications are invited for Diploma in Pharmacy (D.Pharm), Bachelor of Pharmacy (B.Pharm), and Master of Pharmacy (M.Pharm) for the upcoming academic session.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-navy-100">
              {[
                '10+2 Science (PCB/PCM) for D.Pharm & B.Pharm',
                'Transparent Merit & Counseling Process',
                'Scholarship & WB Student Credit Card Support',
                'Dedicated Campus Admission Helpdesk',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button to="/admission" variant="gold" size="lg">
                Apply Online
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/downloads" variant="outlineWhite" size="lg">
                <FileDown className="w-4 h-4" />
                Download Prospectus
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2 text-gold font-bold text-sm uppercase tracking-wider mb-4">
              <Calendar className="w-4 h-4" />
              <span>Important Admission Milestones (Sample)</span>
            </div>
            <div className="space-y-4 text-sm">
              {[
                { label: 'Application & Enquiry Window', date: 'Open Now (2026–27)' },
                { label: 'Document Verification & Counseling', date: 'As per State/University Schedule' },
                { label: 'Commencement of Classes', date: 'August 2026 (Tentative)' },
                { label: 'Admission Helpline', date: institutionInfo.admissionHelpline },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-white/10 last:border-none last:pb-0"
                >
                  <span className="text-navy-100">{row.label}</span>
                  <span className="font-semibold text-white">{row.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

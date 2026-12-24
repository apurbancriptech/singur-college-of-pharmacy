import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { institutionInfo } from '../../data/institution';
import { useToast } from './ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please agree to receive institutional updates.');
      return;
    }
    // Mock submission handler — integrate with newsletter/CRM API
    setSubscribed(true);
    setEmail('');
    addToast('Subscribed to SIPS institutional newsletter!', 'success');
  };

  return (
    <footer className="bg-navy-dark text-white">
      {/* Section 30: Newsletter Subscription Strip */}
      <div className="border-b border-white/10 bg-navy">
        <div className="container-custom py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Stay Informed
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              Subscribe to Institutional Updates & Circulars
            </h3>
            <p className="text-sm text-navy-100 mt-2 max-w-xl">
              Receive admission notifications, seminar alerts, examination schedules, and research news directly in your inbox.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 bg-emerald/20 border border-emerald/40 rounded-xl p-4 text-sm text-emerald-100">
                <CheckCircle2 className="w-5 h-5 text-emerald-light shrink-0" />
                <span>
                  Thank you for subscribing! You will receive academic and admission updates from {institutionInfo.shortName}.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-navy-100/70 text-sm focus:outline-none focus:border-gold"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gold text-navy-dark font-semibold text-sm hover:bg-gold-light transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    Subscribe
                  </button>
                </div>
                <label className="flex items-center gap-2 text-xs text-navy-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="rounded border-white/30 text-emerald focus:ring-gold"
                  />
                  <span>I consent to receive academic and admission communications from SIPS.</span>
                </label>
                {error && <p className="text-xs text-red-300">{error}</p>}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Section 31: Multi-Column Footer */}
      <div className="container-custom py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Column 1: Brand & Contact */}
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <img
              src="/images/logo.png"
              alt={`${institutionInfo.name} Logo`}
              className="w-14 h-14 rounded-full object-contain bg-white p-0.5 shrink-0 shadow-sm"
            />
            <div>
              <span className="block font-heading font-bold text-lg text-white leading-tight">
                {institutionInfo.name}
              </span>
              <span className="block text-xs text-gold-light">{institutionInfo.tagline}</span>
            </div>
          </Link>
          <p className="text-sm text-navy-100 leading-relaxed">
            Committed to cultivating ethical, research-driven, and industry-ready pharmacy professionals in West Bengal.
          </p>
          <div className="space-y-2 text-sm text-navy-100">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{institutionInfo.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <span>{institutionInfo.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <span>{institutionInfo.email}</span>
            </p>
          </div>
          <div className="flex items-center gap-3 pt-2">
            {[
              { icon: Facebook, href: institutionInfo.social.facebook, label: 'Facebook' },
              { icon: Linkedin, href: institutionInfo.social.linkedin, label: 'LinkedIn' },
              { icon: Instagram, href: institutionInfo.social.instagram, label: 'Instagram' },
              { icon: Youtube, href: institutionInfo.social.youtube, label: 'YouTube' },
            ].map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={soc.label}
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-navy-100 hover:bg-emerald hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Institution & Academics */}
        <div className="lg:col-span-2">
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-4">Academics</h4>
          <ul className="space-y-2.5 text-sm text-navy-100">
            <li><Link to="/about" className="hover:text-white transition-colors">About Institution</Link></li>
            <li><Link to="/vision-mission" className="hover:text-white transition-colors">Vision & Mission</Link></li>
            <li><Link to="/courses" className="hover:text-white transition-colors">Courses Offered</Link></li>
            <li><Link to="/departments" className="hover:text-white transition-colors">Departments</Link></li>
            <li><Link to="/faculty" className="hover:text-white transition-colors">Faculty Directory</Link></li>
            <li><Link to="/research" className="hover:text-white transition-colors">Research & Development</Link></li>
          </ul>
        </div>

        {/* Column 3: Admissions & Campus */}
        <div className="lg:col-span-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-4">
            Admissions & Campus
          </h4>
          <ul className="space-y-2.5 text-sm text-navy-100">
            <li><Link to="/admission" className="hover:text-white transition-colors">Admission Process 2026–27</Link></li>
            <li><Link to="/fee-structure" className="hover:text-white transition-colors">Fee Structure</Link></li>
            <li><Link to="/scholarship" className="hover:text-white transition-colors">Scholarships & Financial Aid</Link></li>
            <li><Link to="/placement" className="hover:text-white transition-colors">Placement & Career Cell</Link></li>
            <li><Link to="/infrastructure" className="hover:text-white transition-colors">Infrastructure & Labs</Link></li>
            <li><Link to="/student-life" className="hover:text-white transition-colors">Student Life & Alumni</Link></li>
          </ul>
        </div>

        {/* Column 4: Governance & Resources */}
        <div className="lg:col-span-3">
          <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-4">
            Information & Disclosure
          </h4>
          <ul className="space-y-2.5 text-sm text-navy-100">
            <li><Link to="/notices" className="hover:text-white transition-colors">Notice Board</Link></li>
            <li><Link to="/news-events" className="hover:text-white transition-colors">News & Events</Link></li>
            <li><Link to="/blogs" className="hover:text-white transition-colors">Blogs &amp; Insights</Link></li>
            <li><Link to="/downloads" className="hover:text-white transition-colors">Download Centre</Link></li>
            <li><Link to="/mandatory-disclosure" className="hover:text-white transition-colors">Mandatory Disclosure</Link></li>
            <li><Link to="/committees" className="hover:text-white transition-colors">Institutional Committees</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact & Helpline</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-black/20">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-navy-100">
          <p>
            &copy; {new Date().getFullYear()} {institutionInfo.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-gold transition-colors">
              Terms & Conditions
            </Link>
            <Link to="/mandatory-disclosure" className="hover:text-gold transition-colors">
              Statutory Disclaimer
            </Link>
            <Link to="/admin/login" className="hover:text-gold transition-colors">
              Admin Portal
            </Link>
            <span className="text-navy-100/70">
              Web Architecture: Institutional React Portal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

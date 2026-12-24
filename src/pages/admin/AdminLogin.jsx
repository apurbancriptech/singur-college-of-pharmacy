import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/ToastContext';
import { institutionInfo } from '../../data/institution';
import SEO from '../../components/common/SEO';

export default function AdminLogin() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [email, setEmail] = useState('admin@singurpharmacy.edu.in');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
      addToast('Signed in to SIPS Admin Panel', 'success');
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setEmail('admin@singurpharmacy.edu.in');
    setPassword('Admin@123');
    setError('');
  };

  return (
    <>
      <SEO title="Admin Login" path="/admin/login" />
      <div className="h-screen overflow-hidden bg-surface flex">
        {/* Left Institutional Brand Showcase (Desktop) */}
        <div className="hidden lg:flex lg:w-[48%] bg-navy-dark text-white relative overflow-hidden flex-col justify-between p-10 xl:p-12">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1400&q=80)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-br from-navy-dark/95 via-navy/90 to-emerald-dark/40"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center gap-3.5">
            <img
              src="/images/logo.png"
              alt={institutionInfo.name}
              className="w-12 h-12 rounded-full bg-white p-0.5 object-contain shadow-md"
            />
            <div>
              <span className="block font-heading font-bold text-base text-white">
                {institutionInfo.name}
              </span>
              <span className="block text-xs text-gold-light">{institutionInfo.tagline}</span>
            </div>
          </div>

          <div className="relative z-10 space-y-6 max-w-md">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold-light text-[11px] font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-gold" />
              Institutional CMS Portal
            </span>
            <h1 className="text-3xl xl:text-4xl font-extrabold leading-tight text-white">
              Manage Campus Content, Circulars &amp; Admissions in Real Time
            </h1>
            <p className="text-sm text-navy-100 leading-relaxed">
              Centralized MySQL administration for Notices, News &amp; Events, Blogs, Faculty, Facilities, Gallery, Download Centre, and Mandatory Disclosures.
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                'Instant synchronization across all public pages',
                'Direct PDF & image uploads with MySQL persistence',
                'Protected JWT session & role verification',
              ].map((pt) => (
                <div key={pt} className="flex items-center gap-2.5 text-xs text-navy-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-light shrink-0" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-navy-100/80 border-t border-white/10 pt-5">
            <span className="inline-flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-gold" />
              MySQL Connected Architecture
            </span>
            <span>Session {institutionInfo.academicSession}</span>
          </div>
        </div>

        {/* Right Login Form Panel */}
        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 bg-surface">
          <div className="w-full max-w-md bg-white rounded-3xl border border-line shadow-card-hover p-6 sm:p-8 space-y-5">
            {/* Compact Header */}
            <div className="flex items-center gap-3.5 lg:block">
              <img
                src="/images/logo.png"
                alt={institutionInfo.name}
                className="w-12 h-12 rounded-full bg-white ring-1 ring-line object-contain lg:hidden shrink-0"
              />
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald">
                  Administrator Sign In
                </span>
                <h2 className="text-2xl font-extrabold text-navy mt-0.5">Welcome Back</h2>
                <p className="text-xs text-ink-muted mt-0.5">
                  Sign in to access the {institutionInfo.shortName} Admin Dashboard
                </p>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">
                  Administrator Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@singurpharmacy.edu.in"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-navy mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-line bg-surface text-sm focus:bg-white focus:outline-none focus:border-emerald transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald text-white font-semibold text-sm hover:bg-emerald-dark transition-colors shadow-sm disabled:opacity-60"
              >
                <span>{loading ? 'Signing in...' : 'Sign In to Dashboard'}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            {/* Compact Credentials Helper */}
            <div className="p-3 rounded-xl bg-surface border border-line flex items-center justify-between gap-3 text-[11px] text-ink-muted">
              <div className="min-w-0">
                <p className="font-bold text-navy">Demo Admin (MySQL):</p>
                <p className="truncate">
                  <code className="text-emerald font-semibold">admin@singurpharmacy.edu.in</code> •{' '}
                  <code className="text-emerald font-semibold">Admin@123</code>
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="px-2.5 py-1.5 rounded-lg bg-white border border-line text-navy font-semibold hover:border-emerald hover:text-emerald transition-colors shrink-0"
              >
                Auto-fill
              </button>
            </div>

            <div className="text-center pt-1">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-navy transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Public Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

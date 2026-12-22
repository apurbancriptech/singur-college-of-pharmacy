import { Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/common/SEO';
import Button from '../components/common/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="min-h-[65vh] flex items-center justify-center bg-surface px-4 py-20">
        <div className="max-w-lg text-center space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-navy-50 text-navy font-bold text-xs uppercase tracking-wider">
            Error 404
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-navy">Page Not Found</h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
            The page you are looking for may have been moved or does not exist. Use the navigation menu or return to the homepage.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button to="/" variant="primary">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
            <Button to="/courses" variant="outline">
              <ArrowLeft className="w-4 h-4" />
              Explore Courses
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

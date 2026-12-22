import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import BackToTop from '../components/common/BackToTop';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-ink overflow-x-clip">
      <Header />
      <main className="flex-1 w-full overflow-x-clip">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

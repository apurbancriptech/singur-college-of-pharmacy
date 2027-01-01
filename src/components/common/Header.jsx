import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Search,
  Menu,
  X,
  ChevronDown,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
  Megaphone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { institutionInfo, tickerAnnouncements } from '../../data/institution';
import { mainNavigation } from '../../data/navigation';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import SearchModal from './SearchModal';

export default function Header() {
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 40;
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
    setOpenMenu(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [location.pathname]);

  // Global Ctrl+K / Cmd+K shortcut for site search & Escape to close menus
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-navy-dark text-white text-xs border-b border-white/10">
        <div className="container-custom py-2 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-navy-100">
            <a
              href={`tel:${institutionInfo.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{institutionInfo.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/20">|</span>
            <a
              href={`mailto:${institutionInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              <span>{institutionInfo.email}</span>
            </a>
            <span className="hidden lg:inline text-white/20">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-light" />
              <span>Singur, Hooghly, West Bengal</span>
            </span>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <Link
              to="/admission"
              className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/30 text-gold-light font-semibold hover:bg-gold hover:text-navy-dark transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Helpline: {institutionInfo.admissionHelpline}</span>
            </Link>

            <div className="flex items-center gap-1.5 text-navy-100">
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
                    className="w-6 h-6 rounded-md bg-white/5 hover:bg-emerald hover:text-white flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Announcement Ticker */}
        <div className="bg-navy border-t border-white/10 py-1.5 overflow-hidden">
          <div className="container-custom flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald text-white font-bold uppercase tracking-wider text-[10px] shrink-0 shadow-sm">
              <Megaphone className="w-3 h-3" />
              Updates
            </span>
            <div className="flex-1 overflow-hidden relative [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]">
              <div className="animate-ticker whitespace-nowrap">
                {[...tickerAnnouncements, ...tickerAnnouncements].map((item, i) => (
                  <Link
                    key={`${item.id}-${i}`}
                    to={item.link}
                    className="inline-flex items-center gap-2 mr-10 text-xs text-navy-100 hover:text-gold transition-colors"
                  >
                    <span className="text-gold font-semibold">[{item.badge}]</span>
                    <span>{item.text}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav border-b border-line/80'
            : 'bg-white border-b border-line'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[72px] gap-3">
          {/* Brand Logo & Lockup */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="/images/logo.png"
              alt={`${institutionInfo.name} Logo`}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-contain bg-white shrink-0 ring-1 ring-line transition-transform duration-200 group-hover:scale-105"
            />
            <div className="hidden sm:block">
              <span className="block font-heading font-extrabold text-sm leading-tight text-navy whitespace-nowrap group-hover:text-emerald transition-colors">
                {institutionInfo.shortName} Singur
              </span>
              <span className="block text-[10px] font-medium text-ink-muted leading-tight max-w-[155px] 2xl:max-w-[195px] truncate">
                {institutionInfo.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-0.5 shrink-0">
            {mainNavigation.map((item, idx) => {
              const hasDropdown = Boolean(item.children || item.megaMenu);
              const isOpen = openMenu === item.label;
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              const alignRight = idx >= mainNavigation.length - 3;

              if (!hasDropdown) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    onClick={() => setOpenMenu(null)}
                    className={`px-2 py-2 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'text-emerald bg-emerald-50/90'
                        : 'text-ink hover:text-emerald hover:bg-emerald-50/50'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    to={item.path}
                    onClick={() => setOpenMenu(null)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-0.5 px-2 py-2 rounded-lg text-[12px] 2xl:text-[13px] font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'text-emerald bg-emerald-50/90'
                        : 'text-ink hover:text-emerald hover:bg-emerald-50/50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 opacity-100' : 'opacity-60'
                      }`}
                    />
                  </Link>

                  {/* Mega Menu or Dropdown */}
                  {item.megaMenu ? (
                    <div
                      className={`transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-[640px] z-50 ${
                        isOpen
                          ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                          : 'invisible opacity-0 translate-y-2 pointer-events-none'
                      }`}
                    >
                      <div className="bg-white rounded-2xl shadow-card-hover border border-line p-5 grid grid-cols-12 gap-5">
                        {item.columns.map((col) => (
                          <div key={col.heading} className="col-span-4">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald mb-3 px-2">
                              {col.heading}
                            </p>
                            <ul className="space-y-1">
                              {col.links.map((link) => (
                                <li key={link.path}>
                                  <Link
                                    to={link.path}
                                    onClick={() => setOpenMenu(null)}
                                    className="block p-2 rounded-xl hover:bg-surface transition-colors group/link"
                                  >
                                    <span className="block text-[13px] font-semibold text-navy group-hover/link:text-emerald transition-colors">
                                      {link.label}
                                    </span>
                                    <span className="block text-[11px] text-ink-muted line-clamp-1">
                                      {link.desc}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="col-span-4 rounded-xl bg-navy text-white p-4 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                              Session {institutionInfo.academicSession}
                            </span>
                            <h4 className="text-sm font-bold mt-1 leading-snug">
                              Admissions Open for Pharmacy Programs
                            </h4>
                            <p className="text-[11px] text-navy-100 mt-1.5 leading-relaxed">
                              D.Pharm, B.Pharm &amp; M.Pharm with modern instrumentation labs.
                            </p>
                          </div>
                          <Link
                            to="/admission"
                            onClick={() => setOpenMenu(null)}
                            className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gold text-navy-dark text-xs font-bold hover:bg-gold-light transition-colors"
                          >
                            Apply Online
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`transition-all duration-200 absolute top-full pt-2.5 w-72 z-50 ${
                        alignRight ? 'right-0' : 'left-0'
                      } ${
                        isOpen
                          ? 'visible opacity-100 translate-y-0 pointer-events-auto'
                          : 'invisible opacity-0 translate-y-2 pointer-events-none'
                      }`}
                    >
                      <div className="bg-white rounded-2xl shadow-card-hover border border-line p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.path + child.label}
                            to={child.path}
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl hover:bg-surface transition-colors group/sub"
                          >
                            <div>
                              <span className="block text-[13px] font-semibold text-navy group-hover/sub:text-emerald transition-colors">
                                {child.label}
                              </span>
                              {child.desc && (
                                <span className="block text-[11px] text-ink-muted">
                                  {child.desc}
                                </span>
                              )}
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-emerald opacity-0 -translate-x-1 group-hover/sub:opacity-100 group-hover/sub:translate-x-0 transition-all shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="inline-flex items-center gap-2 px-2.5 py-2 rounded-lg border border-line bg-surface text-navy hover:border-emerald/50 hover:text-emerald transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden 2xl:inline text-xs font-medium text-ink-muted">Search</span>
              <kbd className="hidden 2xl:inline-block text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-line text-ink-muted">
                Ctrl K
              </kbd>
            </button>

            <Link
              to="/admission"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 2xl:px-4 py-2 2xl:py-2.5 rounded-lg bg-emerald text-white text-xs 2xl:text-sm font-semibold hover:bg-emerald-dark transition-all shadow-sm whitespace-nowrap shrink-0"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden p-2.5 rounded-lg border border-line bg-surface text-navy hover:bg-navy-50 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-line max-h-[82vh] overflow-y-auto shadow-xl">
            <div className="container-custom py-4 space-y-1.5">
              {mainNavigation.map((item) => {
                const subLinks = item.megaMenu
                  ? item.columns.flatMap((c) => c.links)
                  : item.children || [];
                const isOpen = openMobileGroup === item.label;

                if (subLinks.length === 0) {
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-navy hover:bg-surface"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="border-b border-line/60 last:border-none pb-1.5">
                    <button
                      type="button"
                      onClick={() => setOpenMobileGroup(isOpen ? null : item.label)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold text-navy hover:bg-surface"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-emerald transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pl-3 pr-1 pb-2 space-y-1">
                        {subLinks.map((sub) => (
                          <Link
                            key={sub.path + sub.label}
                            to={sub.path}
                            className="block px-3 py-2 rounded-lg hover:bg-surface transition-colors"
                          >
                            <span className="block text-sm font-medium text-navy">
                              {sub.label}
                            </span>
                            {sub.desc && (
                              <span className="block text-xs text-ink-muted">{sub.desc}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={`tel:${institutionInfo.admissionHelpline.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-line bg-surface text-navy font-semibold text-sm"
                >
                  <Phone className="w-4 h-4 text-emerald" />
                  Call Admission Desk
                </a>
                <Link
                  to="/admission"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald text-white font-semibold text-sm"
                >
                  Apply for {institutionInfo.academicSession}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

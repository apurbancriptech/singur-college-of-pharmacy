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
  GraduationCap,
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
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileGroup(null);
  }, [location.pathname]);

  return (
    <>
      {/* Top Information Bar */}
      <div className="bg-navy-dark text-white text-xs border-b border-white/10">
        <div className="container-custom py-2 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-navy-100">
            <a
              href={`tel:${institutionInfo.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{institutionInfo.phone}</span>
            </a>
            <a
              href={`mailto:${institutionInfo.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              <span>{institutionInfo.email}</span>
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-light" />
              <span>Singur, Hooghly, WB</span>
            </span>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <Link
              to="/admission"
              className="inline-flex items-center gap-1.5 text-gold-light font-semibold hover:text-white transition-colors"
            >
              <span>Admission Helpline: {institutionInfo.admissionHelpline}</span>
            </Link>
            <div className="flex items-center gap-2.5 text-navy-100">
              <a
                href={institutionInfo.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="hover:text-gold transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={institutionInfo.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-gold transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={institutionInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-gold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={institutionInfo.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="hover:text-gold transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Announcement Ticker */}
        <div className="bg-navy border-t border-white/10 py-1.5 overflow-hidden">
          <div className="container-custom flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-emerald text-white font-semibold uppercase tracking-wider text-[10px] shrink-0">
              <Megaphone className="w-3 h-3" />
              Updates
            </span>
            <div className="flex-1 overflow-hidden relative">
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
        className={`sticky top-0 z-50 transition-all duration-200 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-nav border-b border-line'
            : 'bg-white border-b border-line'
          }`}
      >
        <div className="container-custom flex items-center justify-between h-[74px] gap-2 xl:gap-3">
          {/* Brand Logo & Name */}
          <Link to="/" className="flex items-center gap-2.5 min-w-0 shrink-0 group">
            <img
              src="/images/logo.png"
              alt={`${institutionInfo.name} Logo`}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-contain bg-white shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            {/* <div className="min-w-0">
              <span className="block font-heading font-extrabold text-sm sm:text-base xl:text-[17px] leading-tight text-navy whitespace-nowrap">
                {institutionInfo.shortName} Singur
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium text-ink-muted leading-tight max-w-[160px] sm:max-w-[220px] xl:max-w-[175px] 2xl:max-w-none truncate">
                {institutionInfo.name}
              </span>
            </div> */}
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-0.5 min-w-0">
            {mainNavigation.map((item, idx) => {
              const hasDropdown = Boolean(item.children || item.megaMenu);
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              const alignRight = idx >= mainNavigation.length - 2;

              if (!hasDropdown) {
                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    className={`px-2 2xl:px-2.5 py-2 rounded-lg text-[12.5px] 2xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${isActive
                        ? 'text-emerald bg-emerald-50'
                        : 'text-ink hover:text-navy hover:bg-navy-50/70'
                      }`}
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="relative group">
                  <Link
                    to={item.path}
                    className={`inline-flex items-center gap-0.5 2xl:gap-1 px-2 2xl:px-2.5 py-2 rounded-lg text-[12.5px] 2xl:text-[13px] font-semibold transition-colors whitespace-nowrap ${isActive
                        ? 'text-emerald bg-emerald-50'
                        : 'text-ink hover:text-navy hover:bg-navy-50/70'
                      }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform shrink-0" />
                  </Link>

                  {/* Mega Menu or Dropdown */}
                  {item.megaMenu ? (
                    <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[540px] z-50">
                      <div className="bg-white rounded-2xl shadow-card-hover border border-line p-5 grid grid-cols-2 gap-6">
                        {item.columns.map((col) => (
                          <div key={col.heading}>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald mb-3">
                              {col.heading}
                            </p>
                            <ul className="space-y-1.5">
                              {col.links.map((link) => (
                                <li key={link.path}>
                                  <Link
                                    to={link.path}
                                    className="block p-2 rounded-lg hover:bg-surface transition-colors"
                                  >
                                    <span className="block text-sm font-semibold text-navy">
                                      {link.label}
                                    </span>
                                    <span className="block text-xs text-ink-muted">
                                      {link.desc}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute top-full pt-2 w-72 z-50 ${alignRight ? 'right-0' : 'left-0'
                        }`}
                    >
                      <div className="bg-white rounded-2xl shadow-card-hover border border-line p-2.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.path + child.label}
                            to={child.path}
                            className="block px-3.5 py-2.5 rounded-xl hover:bg-surface transition-colors"
                          >
                            <span className="block text-sm font-semibold text-navy">
                              {child.label}
                            </span>
                            {child.desc && (
                              <span className="block text-xs text-ink-muted">{child.desc}</span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="p-2.5 rounded-lg text-navy hover:bg-navy-50 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/admission"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 2xl:px-4 py-2 2xl:py-2.5 rounded-lg bg-emerald text-white text-xs 2xl:text-sm font-semibold hover:bg-emerald-dark transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              Apply Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2.5 rounded-lg text-navy hover:bg-navy-50 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-line max-h-[80vh] overflow-y-auto">
            <div className="container-custom py-4 space-y-1">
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
                      className="block px-3.5 py-2.5 rounded-lg text-sm font-semibold text-navy hover:bg-surface"
                    >
                      {item.label}
                    </Link>
                  );
                }

                return (
                  <div key={item.label} className="border-b border-line/60 last:border-none pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenMobileGroup(isOpen ? null : item.label)}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-semibold text-navy hover:bg-surface"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pl-4 pb-2 space-y-1">
                        {subLinks.map((sub) => (
                          <Link
                            key={sub.path + sub.label}
                            to={sub.path}
                            className="block px-3 py-2 rounded-lg text-sm text-ink-muted hover:text-emerald hover:bg-surface"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3">
                <Link
                  to="/admission"
                  className="block w-full text-center px-4 py-3 rounded-lg bg-emerald text-white font-semibold text-sm"
                >
                  Apply for Admission 2026–27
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

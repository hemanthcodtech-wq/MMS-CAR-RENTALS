import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Self-Drive', to: '/self-drive' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Tour Packages', to: '/packages' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#031725]/80 to-transparent text-[#FFF9EE]'
            : 'bg-[#FFF9EE]/95 backdrop-blur-md text-[#06283D] border-b border-[#E8E2D8] shadow-sm'
        }`}
      >
      {/* Top Bar */}
      <div
        className={`hidden lg:block border-b transition-colors duration-300 ${
          isTransparent ? 'border-white/15 bg-[#031725]/40' : 'border-[#E8E2D8] bg-[#06283D] text-[#FFF9EE]'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex items-center gap-1.5 text-[#FFF9EE]/90 hover:text-[#C9A45C] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#C9A45C]" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-1.5 text-[#FFF9EE]/90 hover:text-[#C9A45C] transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#C9A45C]" />
              {siteConfig.contact.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <Link
              to="/booking"
              className="flex items-center gap-1.5 text-[#C9A45C] hover:text-[#DEC184] transition-colors font-medium"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp &amp; Ride Enquiry
            </Link>
            <div className="flex items-center gap-3 text-[#FFF9EE]/80">
              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.social.facebook}
                aria-label="Facebook"
                className="hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                aria-label="YouTube"
                className="hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-3">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border-2 border-[#C9A45C] bg-gradient-to-br from-[#FFF9EE] via-[#FFF9EE] to-[#F3E5C8] p-1 shadow-[0_2px_12px_rgba(201,164,92,0.35)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={logo}
              alt="MMS CAR RENTALS"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-serif text-base sm:text-lg font-semibold tracking-[0.1em] whitespace-nowrap ${
                isTransparent ? 'text-[#FFF9EE]' : 'text-[#06283D]'
              }`}
            >
              MMS CAR RENTALS
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.14em] uppercase text-[#C9A45C] whitespace-nowrap">
              Your Journey. Your Choice.
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-3.5 2xl:gap-5">
          {navLinks.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.to}
                className="relative shrink-0"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1 py-2 text-xs 2xl:text-sm font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#C9A45C]'
                        : isTransparent
                          ? 'text-[#FFF9EE]/90 hover:text-[#C9A45C]'
                          : 'text-[#06283D] hover:text-[#C9A45C]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A45C]" />
                      )}
                    </>
                  )}
                </NavLink>

                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full w-64 rounded-xl border border-[#E8E2D8] bg-[#FFF9EE] p-2 shadow-xl text-[#06283D]"
                    >
                      {services.map((srv) => (
                        <Link
                          key={srv.slug}
                          to={`/services/${srv.slug}`}
                          className="block rounded-lg px-3.5 py-2.5 text-sm hover:bg-[#06283D] hover:text-[#FFF9EE] transition-colors"
                        >
                          {srv.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-2 text-xs 2xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#C9A45C]'
                      : isTransparent
                        ? 'text-[#FFF9EE]/90 hover:text-[#C9A45C]'
                        : 'text-[#06283D] hover:text-[#C9A45C]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-gold-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C9A45C]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            )
          )}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C9A45C] px-4 2xl:px-5 py-2 text-xs 2xl:text-sm font-semibold text-[#031725] whitespace-nowrap shadow-md hover:bg-[#DEC184] transition-all"
          >
            Book Your Ride
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation Menu"
            className={`xl:hidden rounded-lg p-2 transition-colors ${
              isTransparent ? 'text-[#FFF9EE] hover:bg-white/10' : 'text-[#06283D] hover:bg-[#06283D]/5'
            }`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      </header>

      {/* Full-Screen Mobile Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-[88px] z-40 flex flex-col justify-between bg-[#031725] text-[#FFF9EE] p-6 overflow-y-auto xl:hidden"
          >
            <nav className="flex flex-col gap-3 pt-4">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `border-b border-white/10 py-3 font-serif text-2xl transition-colors ${
                      isActive ? 'text-[#C9A45C]' : 'text-[#FFF9EE]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-8 space-y-4 pb-8">
              <Link
                to="/booking"
                className="flex w-full items-center justify-center rounded-full bg-[#C9A45C] py-3.5 text-base font-semibold text-[#031725]"
              >
                Book Your Ride
              </Link>
              <div className="text-center text-xs text-[#FFF9EE]/70 space-y-1">
                <p>{siteConfig.contact.phoneDisplay}</p>
                <p>{siteConfig.contact.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

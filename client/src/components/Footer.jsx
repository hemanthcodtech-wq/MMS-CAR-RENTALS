import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { destinations } from '../data/destinations';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#031725] text-[#FFF9EE] pt-16 pb-24 lg:pb-12">
      {/* Top Gold Decorative Line */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C9A45C]/60 to-transparent mb-12" />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#C9A45C] bg-gradient-to-br from-[#FFF9EE] via-[#FFF9EE] to-[#F3E5C8] p-1.5 shadow-[0_2px_14px_rgba(201,164,92,0.3)] shrink-0">
                <img
                  src={logo}
                  alt="AM CAR TRAVELS"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl tracking-wider text-[#FFF9EE]">MMS CAR RENTALS</h3>
                <p className="text-[11px] uppercase tracking-widest text-[#C9A45C]">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#FFF9EE]/70">
              {siteConfig.experience} of trusted road travel across {siteConfig.serviceArea} for individuals, families, and businesses.
            </p>
            <p className="text-xs tracking-wider text-[#C9A45C]">
              {siteConfig.supportingTagline}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-serif text-lg text-[#C9A45C] mb-4">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm text-[#FFF9EE]/75">
              <li><Link to="/" className="hover:text-[#C9A45C] transition-colors">Home</Link></li>
              <li><Link to="/self-drive" className="hover:text-[#C9A45C] transition-colors">Self-Drive Cars</Link></li>
              <li><Link to="/about" className="hover:text-[#C9A45C] transition-colors">About Us</Link></li>
              <li><Link to="/fleet" className="hover:text-[#C9A45C] transition-colors">Our Fleet</Link></li>
              <li><Link to="/packages" className="hover:text-[#C9A45C] transition-colors">Tour Packages</Link></li>
              <li><Link to="/gallery" className="hover:text-[#C9A45C] transition-colors">Gallery</Link></li>
              <li><Link to="/booking" className="hover:text-[#C9A45C] transition-colors">Book a Ride</Link></li>
              <li><Link to="/contact" className="hover:text-[#C9A45C] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Travel Services & Destinations */}
          <div>
            <h4 className="font-serif text-lg text-[#C9A45C] mb-4">Travel Services</h4>
            <ul className="space-y-2.5 text-sm text-[#FFF9EE]/75">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-[#C9A45C] transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-serif text-lg text-[#C9A45C] mt-6 mb-3">Destinations</h4>
            <ul className="space-y-2 text-sm text-[#FFF9EE]/75">
              {destinations.slice(0, 3).map((d) => (
                <li key={d.slug}>
                  <Link to={`/destinations/${d.slug}`} className="hover:text-[#C9A45C] transition-colors">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-lg text-[#C9A45C] mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-[#FFF9EE]/75">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <a href={siteConfig.contact.phoneHref} className="hover:text-[#C9A45C] transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#C9A45C]">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-white/5 text-[#FFF9EE]/80 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.social.facebook}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-white/5 text-[#FFF9EE]/80 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-white/5 text-[#FFF9EE]/80 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9EE]/60">
          <p>&copy; {year} MMS CAR RENTALS. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/legal/self-drive-policy" className="hover:text-[#C9A45C] transition-colors">
              Self-Drive Policy
            </Link>
            <Link to="/legal/privacy-policy" className="hover:text-[#C9A45C] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/legal/terms-and-conditions" className="hover:text-[#C9A45C] transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/legal/cancellation-policy" className="hover:text-[#C9A45C] transition-colors">
              Cancellation Policy
            </Link>
          </div>
        </div>

        {/* Oversized Wordmark */}
        <div className="mt-10 select-none text-center overflow-hidden">
          <span className="font-serif text-[clamp(1.75rem,7vw,6.25rem)] font-bold tracking-[0.14em] text-[#C9A45C]/25 whitespace-nowrap">
            MMS CAR RENTALS
          </span>
        </div>
      </div>
    </footer>
  );
}

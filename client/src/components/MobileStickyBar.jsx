import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

export default function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[#E8E2D8] bg-[#031725]/95 backdrop-blur-md py-2.5 px-3 text-[#FFF9EE] lg:hidden">
      <a
        href={siteConfig.contact.phoneHref}
        className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#FFF9EE]/90"
      >
        <Phone className="h-4 w-4 text-[#C9A45C]" />
        <span>Call</span>
      </a>
      <a
        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 text-[11px] font-medium text-[#FFF9EE]/90"
      >
        <MessageCircle className="h-4 w-4 text-[#C9A45C]" />
        <span>WhatsApp</span>
      </a>
      <Link
        to="/booking"
        className="flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2 text-xs font-semibold text-[#031725] shadow-md"
      >
        <CalendarCheck className="h-4 w-4" />
        <span>Book Now</span>
      </Link>
    </div>
  );
}

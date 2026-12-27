import React from 'react';
import { Phone, Instagram, Facebook, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/businessConfig';
import { useOfficeStatus } from '../utils/officeHours';

interface LogoWordmarkProps {
  variant?: 'lightHeader' | 'darkFooter';
}

/**
 * Brand logo lockup using logo-color.jpg (with mix-blend-multiply on light header)
 * and logo-white.jpg on dark footer.
 */
export const LogoWordmark: React.FC<LogoWordmarkProps> = ({ variant = 'lightHeader' }) => {
  const isLight = variant === 'lightHeader';
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 select-none min-w-0">
      <span
        className={`inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg overflow-hidden shrink-0 ${
          isLight ? 'mix-blend-multiply' : 'mix-blend-lighten'
        }`}
      >
        <img
          src={isLight ? '/images/logo-color.jpg' : '/images/logo-white.jpg'}
          alt="PRIMEedu Global Consultancy logo"
          className="w-full h-full object-cover scale-[1.55]"
        />
      </span>
      <span className="flex flex-col leading-none text-left min-w-0">
        <span
          className={`text-[13px] sm:text-[15px] font-bold tracking-[-0.02em] truncate ${
            isLight ? 'text-[#141B34]' : 'text-white'
          }`}
        >
          PRIMEedu
        </span>
        <span
          className={`text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.09em] sm:tracking-[0.14em] whitespace-nowrap ${
            isLight ? 'text-[#1B7295]' : 'text-[#D9A441]'
          }`}
        >
          GLOBAL CONSULTANCY
        </span>
      </span>
    </span>
  );
};

interface NavbarProps {
  onSectionClick: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'Courses', id: 'courses' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onSectionClick }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#F4F6FA]/95 backdrop-blur-md border-b border-[#141B34]/10">
      <div className="max-w-[1240px] mx-auto px-3 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            const scroller = document.getElementById('scroll-viewport');
            if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="focus:outline-none min-w-0 shrink"
          aria-label={BUSINESS_CONFIG.styledLogoText}
        >
          <LogoWordmark variant="lightHeader" />
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSectionClick(item.id)}
              className="text-[14px] font-medium text-[#141B34]/80 hover:text-[#1B7295] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href={`tel:${BUSINESS_CONFIG.phones.primaryTel}`}
            aria-label={`Call ${BUSINESS_CONFIG.phones.primaryDisplay}`}
            className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3.5 sm:py-2 rounded-full border border-[#141B34]/15 bg-white text-[#141B34] hover:border-[#1B7295] hover:text-[#1B7295] text-[13px] font-semibold transition-colors"
          >
            <Phone className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#1B7295] shrink-0" />
            <span className="hidden sm:inline">{BUSINESS_CONFIG.phones.primaryDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onSectionClick('contact')}
            className="inline-flex items-center justify-center rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white px-3 sm:px-4 py-2 text-[12px] sm:text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="hidden sm:inline">Book a counselling session</span>
            <span className="sm:hidden">Book session</span>
          </button>
        </div>
      </div>

      {/* Mobile & tablet navigation strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex lg:hidden items-center justify-between sm:justify-center gap-2 sm:gap-6 px-3 sm:px-4 pb-2.5 overflow-x-auto"
      >
        {NAV_LINKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSectionClick(item.id)}
            className="text-[12.5px] sm:text-[13px] font-medium text-[#141B34]/85 hover:text-[#1B7295] whitespace-nowrap cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_CONFIG.name}, I would like to inquire about admission and counselling.`
  );

  return (
    <>
      {/* Desktop (>=1400px): fixed in the empty right margin outside max-w-[1240px] */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with PRIMEedu Global Consultancy"
        className="hidden min-[1400px]:flex fixed bottom-6 right-5 z-50 w-12 h-12 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white shadow-lg shadow-[#141B34]/20 items-center justify-center transition-transform duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#1B7295] focus:ring-offset-2"
      >
        <MessageCircle className="w-6 h-6" />
      </a>

      {/* Mobile & Tablet (<1400px): dedicated bottom dock outside the scroll area so it never covers buttons or text */}
      <div className="min-[1400px]:hidden shrink-0 bg-[#F4F6FA] border-t border-[#141B34]/12 px-4 py-2.5 flex items-center justify-between gap-3 z-40">
        <span className="text-[12.5px] font-medium text-[#141B34] truncate">
          {BUSINESS_CONFIG.shortName} · {BUSINESS_CONFIG.phones.primaryDisplay}
        </span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with PRIMEedu Global Consultancy"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E4572E] hover:bg-[#C94620] text-white text-[13px] font-semibold shrink-0 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1B7295] focus:ring-offset-2"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
};

export const Footer: React.FC<{ onSectionClick: (sectionId: string) => void }> = ({
  onSectionClick,
}) => {
  const officeStatus = useOfficeStatus();

  return (
    <footer className="bg-[#141B34] text-white pt-16 pb-12 mt-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/15">
          {/* Brand & Address */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <LogoWordmark variant="darkFooter" />
            <p className="text-[15px] font-medium text-white/95 pt-1">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="text-[13.5px] leading-[1.6] text-white/80 max-w-[380px]">
              {BUSINESS_CONFIG.type}
            </p>
            <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-white/80 max-w-[380px]">
              <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-1" />
              <span>{BUSINESS_CONFIG.location.fullAddress}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A441] mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/85">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onSectionClick(link.id)}
                    className="hover:text-[#E4572E] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Phones & Hours */}
          <div className="lg:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A441] mb-4">
              Phone &amp; Hours
            </p>
            <ul className="space-y-2.5 text-[14px] text-white/85">
              <li>
                <span className="block text-[11.5px] text-white/60">Primary / WhatsApp</span>
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.primaryTel}`}
                  className="font-medium hover:text-[#E4572E] transition-colors"
                >
                  {BUSINESS_CONFIG.phones.primaryDisplay}
                </a>
              </li>
              <li>
                <span className="block text-[11.5px] text-white/60">Secondary</span>
                <a
                  href={`tel:${BUSINESS_CONFIG.phones.secondaryTel}`}
                  className="font-medium hover:text-[#E4572E] transition-colors"
                >
                  {BUSINESS_CONFIG.phones.secondaryDisplay}
                </a>
              </li>
              <li className="pt-1">
                <span className="block text-[11.5px] text-white/60">Office Hours</span>
                <span className="font-medium text-white/90">{officeStatus.displayHours}</span>
                {officeStatus.showBadge && officeStatus.badgeText && (
                  <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#D9A441] text-[#141B34]">
                    {officeStatus.badgeText}
                  </span>
                )}
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A441] mb-4">
              Socials
            </p>
            <ul className="space-y-3 text-[13.5px] text-white/85">
              <li>
                <a
                  href={BUSINESS_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E4572E] transition-colors break-all"
                >
                  <Instagram className="w-4 h-4 text-[#1B7295] shrink-0" />
                  <span>{BUSINESS_CONFIG.social.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.social.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E4572E] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#1B7295] shrink-0" />
                  <span>{BUSINESS_CONFIG.social.facebookName}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-white/75">
          <span>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights reserved.
          </span>
          <span>{BUSINESS_CONFIG.credits}</span>
        </div>
      </div>
    </footer>
  );
};

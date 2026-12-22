import { Link, useHref, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import logoWhite from '@/assets/logo-white.svg';
import drWuLogo from '@/assets/dr-wu-logo.png';

const SOCIAL_HOMEPAGE = 'https://littlemountain-03-bluluma-preview.lovable.app/';

const Footer = () => {
  const { t } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  const services = [
    { label: t('services.implants'), href: '/services/dental-implants' },
    { label: t('services.orthodontics'), href: '/services#orthodontics' },
    { label: t('services.pediatric'), href: '/services#pediatric' },
    { label: t('services.esthetics'), href: '/services#esthetics' },
    { label: t('services.restoratives'), href: '/services#restoratives' },
    { label: t('services.maintenance'), href: '/services#maintenance' },
  ];

  const handleTeamClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const scrollToTeam = () => {
      const el = document.getElementById('our-team');
      if (el) {
        const headerOffset = 80;
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    if (location.pathname === '/') {
      scrollToTeam();
    } else {
      navigate('/');
      setTimeout(scrollToTeam, 300);
    }
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const scrollToContact = () => {
      const el = document.getElementById('contact-section');
      if (el) {
        const headerOffset = 80;
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    if (location.pathname === '/') {
      scrollToContact();
    } else {
      navigate('/');
      setTimeout(scrollToContact, 300);
    }
  };

  const handleWelcomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const scrollToWelcome = () => {
      const el = document.getElementById('welcome-section');
      if (el) {
        const headerOffset = 80;
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };
    if (location.pathname === '/') {
      scrollToWelcome();
    } else {
      navigate('/');
      setTimeout(scrollToWelcome, 300);
    }
  };

  const root = useHref('/').replace(/\/$/, '');

  const links = [
    { label: t('nav.home'), to: '/', onClick: undefined },
    { label: t('nav.office'), to: '/#welcome-section', onClick: handleWelcomeClick },
    { label: t('nav.team'), to: '/#our-team', onClick: handleTeamClick },
    { label: t('nav.faq'), to: '/faq', onClick: undefined },
    { label: t('nav.insights'), to: '/insights', onClick: undefined },
    { label: t('nav.contact'), to: '/#contact-section', onClick: handleContactClick },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* MOBILE — compact */}
      <div className="md:hidden container-site py-8">
        <div className="flex flex-col items-center text-center">
          <img src={logoWhite} alt="Little Mountain Dental Centre" className="h-9 mb-3" />
          <p className="text-primary-foreground/80 text-xs max-w-xs leading-relaxed">
            {t('footer.tagline')}
          </p>

          {/* Social */}
          <div className="flex items-center gap-3 mt-4">
            <a
              href={SOCIAL_HOMEPAGE}
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-primary-foreground/30 text-primary-foreground/90 hover:text-primary hover:bg-primary-foreground transition-colors"
            >
              <Instagram size={16} strokeWidth={1.75} />
            </a>
            <a
              href={SOCIAL_HOMEPAGE}
              aria-label="Facebook"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-primary-foreground/30 text-primary-foreground/90 hover:text-primary hover:bg-primary-foreground transition-colors"
            >
              <Facebook size={16} strokeWidth={1.75} />
            </a>
          </div>

          {/* Hours — single line */}
          <div className="mt-5 text-xs text-primary-foreground/80 space-y-0.5">
            <p>Mon–Fri 9:00am–5:30pm</p>
            <p>Sat 8:30am–5:00pm · Sun {t('footer.closed')}</p>
          </div>

          {/* Compact links — inline */}
          <nav className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-primary-foreground/80">
            {links.map((link, i) => (
              <span key={link.to} className="flex items-center gap-x-3">
                {link.onClick ? (
                  <a href={root + link.to} onClick={link.onClick} className="hover:text-primary-foreground transition-colors">
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.to} className="hover:text-primary-foreground transition-colors">
                    {link.label}
                  </Link>
                )}
                {i < links.length - 1 && <span className="opacity-40">·</span>}
              </span>
            ))}
          </nav>

          <p className="text-primary-foreground/60 text-[11px] mt-5 leading-relaxed">
            {t('footer.richmond')}{' '}
            <a
              href="https://friendlydental.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-primary-foreground transition-colors"
            >
              {t('footer.friendlyDental')}
            </a>
          </p>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block container-site py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto_auto] gap-8 md:gap-0">
          {/* Logo column */}
          <div className="md:pr-[75px]">
            <img src={logoWhite} alt="Little Mountain Dental Centre" className="h-10 mb-4" />
            <p className="text-primary-foreground/80 text-sm max-w-sm leading-relaxed">
              {t('footer.tagline')}
            </p>
            <p className="text-primary-foreground/70 text-sm mt-3">
              {t('footer.richmond')}{' '}
              <a
                href="https://friendlydental.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-primary-foreground transition-colors"
              >
                {t('footer.friendlyDental')}
              </a>
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href={SOCIAL_HOMEPAGE}
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary-foreground/30 text-primary-foreground/90 hover:text-primary hover:bg-primary-foreground transition-colors"
              >
                <Instagram size={18} strokeWidth={1.75} />
              </a>
              <a
                href={SOCIAL_HOMEPAGE}
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-primary-foreground/30 text-primary-foreground/90 hover:text-primary hover:bg-primary-foreground transition-colors"
              >
                <Facebook size={18} strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:px-8">
            <h4 className="font-heading text-lg font-semibold mb-4">{t('footer.links')}</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.to}>
                  {link.onClick ? (
                    <a
                      href={root + link.to}
                      onClick={link.onClick}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.to} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:px-8">
            <h4 className="font-heading text-lg font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link to={s.href} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Hours */}
          <div className="md:pl-8">
            <h4 className="font-heading text-lg font-semibold mb-4">{t('footer.officeHours')}</h4>
            <div className="text-sm text-primary-foreground/80 space-y-1.5">
              <div className="flex justify-between max-w-[220px]">
                <span>Mon – Fri</span>
                <span>9:00am – 5:30pm</span>
              </div>
              <div className="flex justify-between max-w-[220px]">
                <span>Saturday</span>
                <span>8:30am – 5:00pm</span>
              </div>
              <div className="flex justify-between max-w-[220px]">
                <span>Sunday</span>
                <span>{t('footer.closed')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container-site py-4">
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-between">
            <div className="text-xs text-primary-foreground/70">
              {t('footer.copyright')}{' '}
              <span className="mx-1 opacity-50">|</span>{' '}
              <span className="opacity-60 text-[11px]">
                {t('footer.webdesign')}{' '}
                <a href="https://bluluma.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                  Bluluma.com
                </a>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <img src={drWuLogo} alt="Dr. Wu" className="h-5 w-5 object-contain" />
              <a
                href="https://www.drpatrickwu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Dr. Patrick Wu
              </a>
            </div>
            <div className="w-[200px]" />
          </div>
          {/* Mobile */}
          <div className="md:hidden text-center space-y-1">
            <p className="text-xs text-primary-foreground/70">{t('footer.copyright')}</p>
            <p className="text-[11px] text-primary-foreground/50">
              {t('footer.webdesign')}{' '}
              <a href="https://bluluma.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors">
                Bluluma.com
              </a>
            </p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <img src={drWuLogo} alt="Dr. Wu" className="h-5 w-5 object-contain" />
              <a
                href="https://www.drpatrickwu.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                Dr. Patrick Wu
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

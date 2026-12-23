import { Link } from 'react-router-dom';
import { useI18n } from '@/lib/i18n';
import heroVideo from '@/assets/hero-video.mp4';
import heroPoster from '@/assets/hero-video-poster.webp';
import heroMobile from '@/assets/clinic-library-mobile-hero.webp';
import { useState, useEffect } from 'react';

const HeroSection = () => {
  const { t, lang } = useI18n();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      const headerOffset = 80;
      const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Render title with line break for Chinese
  const renderTitle = () => {
    const title = t('hero.title');
    if (lang === 'zh' && title.includes('\n')) {
      return title.split('\n').map((line, i) => (
        <span key={i}>
          {line}
          {i === 0 && <br />}
        </span>
      ));
    }
    return title;
  };

  return (
    <section className="relative min-h-[60vh] md:min-h-[85vh] flex items-center justify-center overflow-hidden">
      {isMobile ? (
        <img
          src={heroMobile}
          alt={({
            en: 'Bookshelves and seating in the clinic waiting area',
            zh: '診所候診區的書架與座位',
            ja: 'クリニックの待合室にある本棚と椅子',
          })[lang]}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          poster={heroPoster}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-foreground/25" />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 py-12">
        <h1 className="font-heading text-[clamp(1.5rem,5vw,4.5rem)] font-semibold text-background max-w-5xl leading-[1.15] mb-4 md:mb-6 uppercase tracking-wide px-2">
          {renderTitle()}
        </h1>
        <p className="text-background/90 text-base md:text-lg max-w-xl leading-relaxed mb-8">
          {t('hero.cta.line1')}
          <br />
          {t('hero.cta.line2')}
          <br />
          {t('hero.cta.line3')}
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://can4.recallmax.com/rsm/request/public/bookOnline/patient/layout.html?a=4I2a1Em7OEBY8Ctshkcy5vQAG_ERIToVBa1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-medium text-sm tracking-wider uppercase rounded hover:bg-brand-green-dark transition-colors"
          >
            {t('hero.cta1')}
          </a>
          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-3 border border-background text-background font-medium text-sm tracking-wider uppercase rounded hover:bg-background/10 transition-colors"
          >
            {t('hero.cta2')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

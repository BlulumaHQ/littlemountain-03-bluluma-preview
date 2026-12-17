import Seo from '@/components/Seo';
import HeroSection from '@/components/HeroSection';
import InsuranceSection from '@/components/InsuranceSection';
import WelcomeSection from '@/components/WelcomeSection';
import TrustSection from '@/components/TrustSection';
import TeamSection from '@/components/TeamSection';
import ServicesSection from '@/components/ServicesSection';
import CdcpSection from '@/components/CdcpSection';
import ReviewsSection from '@/components/ReviewsSection';
import FaqSection from '@/components/FaqSection';
import ContactSection from '@/components/ContactSection';
import { useI18n } from '@/lib/i18n';

const Index = () => {
  const { t } = useI18n();
  const qa = [['cdcp.faqQ', 'cdcp.faqA'], ['faq.q1', 'faq.a1'], ['faq.q2', 'faq.a2'], ['faq.q3', 'faq.a3'], ['faq.q4', 'faq.a4'], ['faq.q5', 'faq.a5']];
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(([q, a]) => ({
      '@type': 'Question',
      name: t(q),
      acceptedAnswer: { '@type': 'Answer', text: t(a) },
    })),
  };
  return (
    <>
      <Seo
        title="Little Mountain Dental Centre | Family Dentist in Vancouver"
        description="Family dentist at 620 East Broadway, Vancouver. We accept CDCP, direct bill most insurance and welcome new patients. Book online."
        canonicalPath="/"
      />
      <HeroSection />
      <InsuranceSection />
      <WelcomeSection />
      <TrustSection />
      <ServicesSection />
      <CdcpSection />
      <ReviewsSection />
      <TeamSection />
      <FaqSection />
      <ContactSection />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
};

export default Index;


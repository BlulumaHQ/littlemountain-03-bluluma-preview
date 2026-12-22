import { Helmet } from 'react-helmet-async';
import { useI18n } from '@/lib/i18n';
import { alternateLinks, canonicalUrl, htmlLang, isTranslated } from '@/lib/localeHead';

interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string; // English path, e.g. "/", "/faq", "/insights/cdcp..."
  noindex?: boolean;
}

// Chinese title and description reuse wording already on each page.
const ZH_META: Record<string, { title: string; description: string }> = {
  '/': { title: 'hero.cta.line2', description: 'footer.tagline' },
  '/services': { title: 'services.title', description: 'services.subtitle' },
  '/faq': { title: 'faqPage.title', description: 'faqPage.desc' },
};

const Seo = (props: SeoProps) => {
  const { canonicalPath, noindex } = props;
  const { lang, t } = useI18n();
  const zh = lang === 'zh' && !noindex ? ZH_META[canonicalPath] : undefined;
  const title = zh ? `${t(zh.title)}｜Little Mountain Dental Centre` : props.title;
  const description = zh ? t(zh.description) : props.description;
  const canonical = canonicalUrl(lang, canonicalPath);
  return (
    <Helmet>
      <html lang={htmlLang(lang)} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={canonical} />}
      {!noindex && (lang !== 'zh' || isTranslated(canonicalPath)) && alternateLinks(canonicalPath)}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default Seo;

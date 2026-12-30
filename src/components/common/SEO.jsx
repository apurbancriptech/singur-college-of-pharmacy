import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { institutionInfo } from '../../data/institution';
import { SITE_CONFIG } from '../../utils/constants';
import { useSiteData } from '../../context/DataContext';

function normalizePath(p) {
  if (!p) return '/';
  const trimmed = p.trim();
  if (trimmed.length > 1 && trimmed.endsWith('/')) {
    return trimmed.slice(0, -1);
  }
  return trimmed;
}

export default function SEO({
  title,
  description,
  keywords,
  path,
  breadcrumbs = [],
}) {
  const { pathname } = useLocation();
  const { seo } = useSiteData();
  const pages = seo?.pages || [];
  const schemas = seo?.schemas || [];

  const resolvedPath = normalizePath(path || pathname || '/');

  // Match page-wise SEO override from MySQL by normalized path
  const pageOverride = pages.find((p) => normalizePath(p.pagePath) === resolvedPath);

  const fullTitle =
    pageOverride?.metaTitle?.trim() ||
    (title
      ? `${title} | ${institutionInfo.name}`
      : `${institutionInfo.name} | ${institutionInfo.tagline}`);

  const metaDescription =
    pageOverride?.metaDescription?.trim() ||
    description ||
    `${institutionInfo.name} (${institutionInfo.shortName}) in Singur, Hooghly, West Bengal — offering D.Pharm, B.Pharm, and M.Pharm programs with modern laboratories and research focus.`;

  const metaKeywords = pageOverride?.metaKeywords?.trim() || keywords || '';
  const canonical =
    pageOverride?.canonicalUrl?.trim() || `${SITE_CONFIG.baseUrl}${resolvedPath}`;
  const ogImage = pageOverride?.ogImage?.trim() || '';
  const robotsDirective = pageOverride?.robotsDirective?.trim() || 'index, follow';

  // Active global + page-specific JSON-LD schemas from SEO Manager
  const dynamicSchemas = schemas
    .filter(
      (s) =>
        s.isActive &&
        (s.scope === 'global' ||
          (s.scope === 'page' && normalizePath(s.pagePath) === resolvedPath))
    )
    .map((s) => {
      try {
        const obj = typeof s.jsonLd === 'string' ? JSON.parse(s.jsonLd) : s.jsonLd;
        return JSON.stringify(obj);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  // Fallback EducationalOrganization schema if no global schema is defined in DB yet
  const fallbackOrgSchema =
    dynamicSchemas.length === 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name: institutionInfo.name,
          alternateName: institutionInfo.shortName,
          url: SITE_CONFIG.baseUrl,
          email: institutionInfo.email,
          telephone: institutionInfo.phone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'NH-19, Singur',
            addressLocality: 'Hooghly',
            addressRegion: 'West Bengal',
            postalCode: '712409',
            addressCountry: 'IN',
          },
        }
      : null;

  const breadcrumbSchema =
    breadcrumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: SITE_CONFIG.baseUrl,
            },
            ...breadcrumbs.map((b, idx) => ({
              '@type': 'ListItem',
              position: idx + 2,
              name: b.label,
              item: b.path ? `${SITE_CONFIG.baseUrl}${b.path}` : canonical,
            })),
          ],
        }
      : null;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {metaKeywords && <meta name="keywords" content={metaKeywords} />}
      <meta name="robots" content={robotsDirective} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      {ogImage && <meta property="og:image" content={ogImage} />}
      {fallbackOrgSchema && (
        <script type="application/ld+json">{JSON.stringify(fallbackOrgSchema)}</script>
      )}
      {dynamicSchemas.map((jsonStr, idx) => (
        <script key={`dyn-schema-${idx}`} type="application/ld+json">
          {jsonStr}
        </script>
      ))}
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
}

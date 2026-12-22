import { Helmet } from 'react-helmet-async';
import { institutionInfo } from '../../data/institution';
import { SITE_CONFIG } from '../../utils/constants';

export default function SEO({
  title,
  description,
  path = '/',
  breadcrumbs = [],
}) {
  const fullTitle = title
    ? `${title} | ${institutionInfo.name}`
    : `${institutionInfo.name} | ${institutionInfo.tagline}`;

  const metaDescription =
    description ||
    `${institutionInfo.name} (${institutionInfo.shortName}) in Singur, Hooghly, West Bengal — offering D.Pharm, B.Pharm, and M.Pharm programs with modern laboratories and research focus.`;

  const canonical = `${SITE_CONFIG.baseUrl}${path}`;

  const orgSchema = {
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
  };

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
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical} />
      <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
    </Helmet>
  );
}

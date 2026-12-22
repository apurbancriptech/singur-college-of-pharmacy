import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import FAQSection from '../components/home/FAQSection';

export default function FAQ() {
  const breadcrumbs = [{ label: 'FAQ', path: '/faq' }];

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Common questions about D.Pharm, B.Pharm, M.Pharm admissions, fees, scholarships, hostel, and placements at SIPS."
        path="/faq"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Help & Guidance"
        title="Frequently Asked Questions"
        subtitle="Everything prospective students and parents need to know about studying at SIPS."
        breadcrumbs={breadcrumbs}
      />
      <FAQSection />
    </>
  );
}

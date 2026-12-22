import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import ContactSection from '../components/home/ContactSection';

export default function Contact() {
  const breadcrumbs = [{ label: 'Contact Us', path: '/contact' }];

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Singur Institute of Pharmaceutical Sciences for admissions, campus visits, or general enquiries."
        path="/contact"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Connect With Us"
        title="Contact & Campus Location"
        subtitle="We welcome prospective students, parents, and industry partners to reach out or visit our Singur campus."
        breadcrumbs={breadcrumbs}
      />
      <ContactSection />
    </>
  );
}

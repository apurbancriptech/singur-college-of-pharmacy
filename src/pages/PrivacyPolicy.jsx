import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { institutionInfo } from '../data/institution';

export default function PrivacyPolicy() {
  const breadcrumbs = [{ label: 'Privacy Policy', path: '/privacy-policy' }];

  return (
    <>
      <SEO
        title="Privacy Policy"
        description={`Privacy policy of ${institutionInfo.name}.`}
        path="/privacy-policy"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use, and protect enquiry and applicant information."
        breadcrumbs={breadcrumbs}
      />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-5 text-sm text-ink-muted leading-relaxed">
          <h2 className="text-xl font-bold text-navy">1. Information Collection</h2>
          <p>
            {institutionInfo.name} collects personal details (such as name, email address, phone number, and academic background) solely when voluntarily submitted through our admission enquiry, alumni registration, or newsletter forms.
          </p>
          <h2 className="text-xl font-bold text-navy">2. Purpose of Use</h2>
          <p>
            Submitted information is used exclusively by the Admission Cell and Academic Administration to respond to your queries, share prospectus/counseling updates, and fulfill statutory academic processes.
          </p>
          <h2 className="text-xl font-bold text-navy">3. Data Protection</h2>
          <p>
            We do not sell or lease applicant contact information to third-party marketers. For data correction or removal requests, write to{' '}
            <span className="text-navy font-semibold">{institutionInfo.email}</span>.
          </p>
        </div>
      </section>
    </>
  );
}

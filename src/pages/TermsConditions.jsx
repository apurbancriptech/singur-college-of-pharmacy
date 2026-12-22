import SEO from '../components/common/SEO';
import PageHero from '../components/common/PageHero';
import { institutionInfo } from '../data/institution';

export default function TermsConditions() {
  const breadcrumbs = [{ label: 'Terms & Conditions', path: '/terms-and-conditions' }];

  return (
    <>
      <SEO
        title="Terms & Conditions"
        description={`Website terms and institutional disclaimer for ${institutionInfo.name}.`}
        path="/terms-and-conditions"
        breadcrumbs={breadcrumbs}
      />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Terms governing the use of the institutional portal and academic information."
        breadcrumbs={breadcrumbs}
      />
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl space-y-5 text-sm text-ink-muted leading-relaxed">
          <h2 className="text-xl font-bold text-navy">1. Academic Information</h2>
          <p>
            While every effort is made to keep course curricula, fee structures, and examination schedules current, final admissions and academic regulations remain subject to the notifications of the Pharmacy Council of India (PCI), affiliating university, and Government of West Bengal.
          </p>
          <h2 className="text-xl font-bold text-navy">2. Sample Data Notice</h2>
          <p>
            Items marked as &ldquo;Sample Placeholder&rdquo; on this portal are provided for structural demonstration and should be verified directly with the Campus Admission Cell.
          </p>
        </div>
      </section>
    </>
  );
}

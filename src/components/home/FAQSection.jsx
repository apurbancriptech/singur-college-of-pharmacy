import { useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { faqsData } from '../../data/faqs';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

export default function FAQSection() {
  const [openId, setOpenId] = useState(faqsData[0]?.id);

  return (
    <section className="section-padding bg-white border-b border-line">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Answers for Prospective Students & Parents"
              subtitle="Clarity on courses, eligibility, scholarships, hostel facilities, and career pathways."
            />
            <div className="mt-6">
              <Button to="/faq" variant="outline">
                View All FAQs
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqsData.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-line bg-surface overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 text-left font-bold text-sm sm:text-base text-navy hover:bg-white transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-emerald shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-ink-muted leading-relaxed border-t border-line/60 pt-3 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

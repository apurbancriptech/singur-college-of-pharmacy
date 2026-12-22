import { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { faqsData } from '../../data/faqs';

export default function ModernFAQSection({
  faqs = faqsData,
  eyebrow = 'Frequently Asked Questions',
  title = 'Everything You Need to Know',
  subtitle = 'Quick answers on programs, eligibility, scholarships, laboratory training, and career pathways.',
  bgClass = 'bg-surface',
}) {
  const [faqCategory, setFaqCategory] = useState('All');
  const [openFaqId, setOpenFaqId] = useState(faqs[0]?.id || null);

  const faqCategories = ['All', ...new Set(faqs.map((f) => f.category))];
  const filteredFaqs =
    faqCategory === 'All' ? faqs : faqs.filter((f) => f.category === faqCategory);

  return (
    <section className={`section-padding ${bgClass} border-t border-line`}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro & Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />

            <div className="rounded-2xl bg-navy text-white p-6 space-y-4 shadow-card">
              <div className="w-11 h-11 rounded-xl bg-gold/20 text-gold flex items-center justify-center">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Still Have Questions?</h3>
                <p className="text-xs sm:text-sm text-navy-100 mt-1.5 leading-relaxed">
                  Speak directly with our Admission &amp; Academic Counseling Desk for personalized guidance.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button to="/contact" variant="gold" size="sm">
                  <PhoneCall className="w-4 h-4" />
                  Contact Us
                </Button>
                <Button to="/admission" variant="outlineWhite" size="sm">
                  Apply Online
                </Button>
              </div>
            </div>
          </div>

          {/* Right Interactive Category Filter + Accordion */}
          <div className="lg:col-span-7 space-y-5">
            {faqCategories.length > 2 && (
              <div className="flex flex-wrap gap-2">
                {faqCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFaqCategory(cat);
                      setOpenFaqId(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      faqCategory === cat
                        ? 'bg-emerald text-white'
                        : 'bg-white text-ink-muted border border-line hover:text-navy'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-emerald/50 bg-white shadow-card'
                        : 'border-line bg-white/70 hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            isOpen ? 'bg-emerald text-white' : 'bg-navy-50 text-navy'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald mb-0.5">
                            {faq.category}
                          </span>
                          <span className="font-bold text-sm sm:text-base text-navy">
                            {faq.question}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald' : 'text-ink-muted'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pl-[3.75rem] text-sm text-ink-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

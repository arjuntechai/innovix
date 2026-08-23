import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faq } from '@/content';
import { Section } from '@/components/Section';

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const headingId = useId();

  return (
    <Section
      id="faq"
      background="bg-[#111111]"
      ariaLabelledBy={headingId}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center flex flex-col items-center">
          <div className="relative pb-2 mb-5">
            <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#6B6B6B]">
              {faq.eyebrow}
            </p>
            <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" />
          </div>
          <h2
            id={headingId}
            className="text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-semibold tracking-tight text-[#E8E8E8]"
          >
            {faq.headline}
          </h2>
        </div>

        <dl className="mt-14 md:mt-20 space-y-3">
          {faq.items.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                key={item.question}
                className="rounded-lg bg-gradient-to-b from-[#151515] to-[#0D0D0D] border border-[#2A2A2A] overflow-hidden transition-colors duration-300 hover:border-accent/30"
              >
                <dt>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 md:px-8 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
                  >
                    <span className="text-base md:text-lg font-semibold tracking-tight text-[#E8E8E8]">
                      {item.question}
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      className={`flex-shrink-0 mt-0.5 text-accent transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </dt>
                <dd
                  id={answerId}
                  hidden={!isOpen}
                  className="px-6 pb-5 md:px-8 md:pb-6 -mt-1"
                >
                  <p className="text-base md:text-lg leading-relaxed text-[#A0A0A0]">
                    {item.answer}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Section>
  );
}

export default FAQSection;

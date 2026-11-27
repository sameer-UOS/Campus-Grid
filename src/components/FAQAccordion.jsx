import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="divide-y divide-surface-border border-y border-surface-border" role="region" aria-label="Frequently Asked Questions">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `faq-btn-${idx}`;
        const panelId = `faq-panel-${idx}`;

        return (
          <div key={idx} className="py-5 sm:py-6 transition-colors">
            <button
              type="button"
              id={buttonId}
              onClick={() => toggleItem(idx)}
              className="w-full min-h-[44px] flex items-center justify-between text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg py-1.5 px-1 -mx-1"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span className="text-base sm:text-lg font-bold font-heading text-navy group-hover:text-accent transition-colors pr-4 sm:pr-6">
                {item.question}
              </span>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                isOpen ? 'rotate-180 bg-accent-light text-accent' : 'bg-surface text-charcoal-500'
              }`}>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="mt-3.5 pr-2 sm:pr-8 text-sm sm:text-base text-charcoal-600 leading-relaxed animate-fadeIn"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

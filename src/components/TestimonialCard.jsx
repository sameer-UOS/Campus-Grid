import React from 'react';
import { Quote, Building2 } from 'lucide-react';

export default function TestimonialCard({ testimonial = {} }) {
  if (!testimonial || !testimonial.quote) {
    return null;
  }

  const initials = testimonial.authorName
    ? testimonial.authorName.split(' ').map(n => n[0]).join('')
    : 'CG';

  return (
    <div className="bg-white rounded-2xl border border-surface-border p-7 sm:p-8 flex flex-col justify-between hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 relative">
      {/* Illustrative Notice Pill */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-mono text-charcoal-400 uppercase bg-surface px-2.5 py-1 rounded border border-surface-border">
          [Illustrative Design Placeholder]
        </span>
        <Quote className="w-6 h-6 text-accent/40" aria-hidden="true" />
      </div>

      {/* Quotation text */}
      <blockquote className="text-charcoal-700 text-sm sm:text-base leading-relaxed mb-6 italic">
        "{testimonial.quote}"
      </blockquote>

      {/* Author and Enterprise details */}
      <div className="pt-4 border-t border-surface-borderSubtle flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold text-xs flex-shrink-0" aria-hidden="true">
          {initials}
        </div>
        <div>
          <h4 className="text-sm font-bold text-navy leading-tight font-heading">
            {testimonial.authorName}
          </h4>
          <p className="text-xs text-charcoal-500 font-medium">
            {testimonial.authorRole}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-accent font-medium">
            <Building2 className="w-3 h-3 text-accent" aria-hidden="true" />
            <span>{testimonial.companyName}</span>
            <span className="text-charcoal-400">· {testimonial.sector}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

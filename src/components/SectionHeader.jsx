import React from 'react';

export default function SectionHeader({
  badge = null,
  title = '',
  description = null,
  centered = false,
  className = ''
}) {
  return (
    <div className={`mb-12 ${centered ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'} ${className}`}>
      {badge && (
        <span className="badge-label">
          {badge}
        </span>
      )}
      
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold font-heading text-navy tracking-tight leading-[1.2]">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-charcoal-600 leading-relaxed font-normal">
          {description}
        </p>
      )}
    </div>
  );
}

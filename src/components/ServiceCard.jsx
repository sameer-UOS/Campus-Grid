import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  Code2,
  Smartphone,
  Palette,
  ShoppingBag,
  TrendingUp,
  Search,
  BrainCircuit,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  Globe,
  Code2,
  Smartphone,
  Palette,
  ShoppingBag,
  TrendingUp,
  Search,
  BrainCircuit
};

export default function ServiceCard({ service = {} }) {
  const IconComponent = iconMap[service.icon] || Code2;

  return (
    <div className="group bg-white rounded-2xl border border-surface-border p-7 sm:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Soft Rounded Icon Container (ZamaApp Style) */}
        <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-navy group-hover:bg-accent-light group-hover:text-accent transition-colors mb-5">
          <IconComponent className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold font-heading text-navy group-hover:text-accent transition-colors mb-2.5">
          {service.title}
        </h3>

        {/* Short Human-Written Description */}
        <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
          {service.shortDesc}
        </p>
      </div>

      {/* Footer Learn More Action */}
      <div className="pt-4 border-t border-surface-border">
        <Link
          to={`/services#${service.id}`}
          aria-label={`Learn more about ${service.title}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover transition-colors group-hover:translate-x-0.5 duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md py-0.5 px-1 -mx-1"
        >
          <span>Learn more</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

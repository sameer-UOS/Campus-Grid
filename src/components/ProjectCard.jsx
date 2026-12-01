import React from 'react';
import { ArrowUpRight, Check, Layout, Smartphone, ShoppingBag, BrainCircuit, Truck } from 'lucide-react';

export default function ProjectCard({ project = {}, onViewDetails }) {
  // Clean, realistic visual representation of actual digital products
  const renderVisual = () => {
    switch (project.visualTheme) {
      case 'portal':
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            {/* Clean Browser / App Window Chrome */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-surface-border">
              <div className="flex items-center space-x-1.5 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-charcoal-300 flex-shrink-0" />
                <div className="w-2.5 h-2.5 rounded-full bg-charcoal-300 flex-shrink-0" />
                <div className="w-2.5 h-2.5 rounded-full bg-charcoal-300 flex-shrink-0" />
                <span className="ml-2 text-[10px] font-medium text-charcoal-500 truncate">portal.client-hub.com</span>
              </div>
              <span className="text-[10px] font-medium text-accent bg-white px-2 py-0.5 rounded border border-surface-border flex-shrink-0">
                Client Portal
              </span>
            </div>

            {/* Dashboard Mockup Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2">
              <div className="bg-white p-2.5 rounded border border-surface-border shadow-subtle">
                <span className="text-[9px] text-charcoal-500 block">Milestones Completed</span>
                <span className="text-sm font-bold text-navy mt-0.5 block">8 / 10</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-surface-border shadow-subtle">
                <span className="text-[9px] text-charcoal-500 block">Invoices Paid</span>
                <span className="text-sm font-bold text-navy mt-0.5 block">100% Up to Date</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-surface-border shadow-subtle">
                <span className="text-[9px] text-charcoal-500 block">Active Sprints</span>
                <span className="text-sm font-bold text-accent mt-0.5 block">Sprint 4 Active</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>Secure Role-Based Access</span>
              <span className="text-accent font-medium">Stripe Payments Enabled</span>
            </div>
          </div>
        );

      case 'mobile':
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5 text-xs text-navy font-semibold">
                <Smartphone className="w-3.5 h-3.5 text-accent" />
                <span>CareConnect Mobile App</span>
              </div>
              <span className="text-[10px] font-medium text-charcoal-500">iOS & Android</span>
            </div>

            <div className="flex items-center justify-center py-2">
              <div className="w-full max-w-[13rem] bg-white p-2.5 rounded-lg border border-surface-border shadow-subtle text-center">
                <span className="text-[10px] text-charcoal-500 block">Next Doctor Appointment</span>
                <span className="text-xs font-bold text-navy mt-0.5 block">Dr. Sarah Adams — 10:30 AM</span>
                <div className="mt-1.5 flex justify-center gap-2">
                  <span className="text-[9px] bg-accent-light text-accent-dark px-2 py-0.5 rounded font-medium border border-accent-subtle">
                    Confirmed
                  </span>
                  <span className="text-[9px] bg-surface text-charcoal-600 px-2 py-0.5 rounded font-medium border border-surface-border">
                    SMS Reminder Sent
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>60-Second Booking Flow</span>
              <span className="text-accent font-medium">Digital Intake Forms</span>
            </div>
          </div>
        );

      case 'logistics':
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5 text-xs text-navy font-semibold">
                <Truck className="w-3.5 h-3.5 text-accent" />
                <span>Dispatch & Route Board</span>
              </div>
              <span className="text-[10px] font-medium text-accent-dark bg-accent-light px-2 py-0.5 rounded border border-accent-subtle">
                35 Drivers Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 py-2">
              <div className="bg-white p-2.5 rounded border border-surface-border shadow-subtle">
                <span className="text-[9px] text-charcoal-500 block">Deliveries Assigned</span>
                <span className="text-sm font-bold text-navy mt-0.5 block">142 Orders Today</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-surface-border shadow-subtle">
                <span className="text-[9px] text-charcoal-500 block">Customer ETA Tracking</span>
                <span className="text-sm font-bold text-accent mt-0.5 block">Live Map Links Active</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>Turn-by-Turn Mobile View</span>
              <span className="text-navy font-medium">Zero Lost Packages</span>
            </div>
          </div>
        );

      case 'ai':
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5 text-xs text-navy font-semibold">
                <BrainCircuit className="w-3.5 h-3.5 text-accent" />
                <span>Internal Knowledge Assistant</span>
              </div>
              <span className="text-[10px] font-medium text-charcoal-500">Private & Secure</span>
            </div>

            <div className="bg-white p-2.5 rounded-lg border border-surface-border shadow-subtle my-auto">
              <div className="text-[10px] text-charcoal-500 flex items-center justify-between">
                <span>Employee Question: "What is our warranty return policy?"</span>
                <span className="text-accent text-[9px]">Answer found in 1.2s</span>
              </div>
              <div className="mt-1 text-xs text-navy font-medium">
                "Items may be returned within 30 days with original receipt..."
              </div>
              <span className="text-[9px] text-charcoal-400 block mt-1">Source: Operations_Manual_2026.pdf (Page 14)</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>Indexed Company Documents</span>
              <span className="text-accent font-medium">Exact Source Citations</span>
            </div>
          </div>
        );

      case 'commerce':
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5 text-xs text-navy font-semibold">
                <ShoppingBag className="w-3.5 h-3.5 text-accent" />
                <span>Boutique Storefront</span>
              </div>
              <span className="text-[10px] font-medium text-charcoal-500">Mobile Optimized</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2 text-center">
              <div className="bg-white p-2 rounded border border-surface-border">
                <span className="text-[9px] text-charcoal-500 block">Catalog</span>
                <span className="text-xs font-bold text-navy mt-0.5 block">Instant Filter</span>
              </div>
              <div className="bg-white p-2 rounded border border-surface-border">
                <span className="text-[9px] text-charcoal-500 block">Checkout</span>
                <span className="text-xs font-bold text-accent mt-0.5 block">2-Step Flow</span>
              </div>
              <div className="bg-white p-2 rounded border border-surface-border">
                <span className="text-[9px] text-charcoal-500 block">Payments</span>
                <span className="text-xs font-bold text-navy mt-0.5 block">Apple Pay</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>Fast Mobile Page Speeds</span>
              <span className="text-accent font-medium">Automated Inventory</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="w-full min-h-[11rem] bg-surface-muted p-4 relative overflow-hidden flex flex-col justify-between border-b border-surface-border">
            <div className="flex items-center justify-between pb-2 border-b border-surface-border">
              <div className="flex items-center gap-1.5 text-xs text-navy font-semibold">
                <Layout className="w-3.5 h-3.5 text-accent" />
                <span>Design System & UI Library</span>
              </div>
              <span className="text-[10px] font-medium text-charcoal-500">Figma to Code</span>
            </div>

            <div className="flex items-center justify-center gap-2 py-2">
              <div className="px-3 py-1.5 rounded bg-white border border-surface-border text-xs font-medium text-navy shadow-subtle">
                Primary Button
              </div>
              <div className="px-3 py-1.5 rounded bg-navy text-white text-xs font-medium shadow-subtle">
                Action Button
              </div>
              <div className="px-3 py-1.5 rounded bg-accent text-white text-xs font-medium shadow-subtle">
                Accent Pill
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-charcoal-500">
              <span>120+ Reusable Components</span>
              <span className="text-accent font-medium">Tested with Real Users</span>
            </div>
          </div>
        );
    }
  };

  const deliverables = Array.isArray(project.deliverablesList) ? project.deliverablesList : [];
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];

  return (
    <div className="bg-white rounded-2xl border border-surface-border overflow-hidden hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group h-full">
      <div>
        {/* Visual Preview — Image or Interactive Vector Chrome */}
        {project.image ? (
          <div className="w-full h-44 bg-surface-muted overflow-hidden border-b border-surface-border relative">
            <img
              src={project.image}
              alt={`${project.title} interface preview`}
              loading="lazy"
              decoding="async"
              width="600"
              height="350"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          renderVisual()
        )}

        <div className="p-6 sm:p-7">
          {/* Category & Demo Badge */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider bg-accent-light px-2.5 py-1 rounded">
              {project.category}
            </span>
            <span className="text-[10px] font-medium text-charcoal-500 bg-surface px-2 py-0.5 rounded border border-surface-border">
              Demonstration Project
            </span>
          </div>

          {/* Title & Industry */}
          <h3 className="text-xl font-bold font-heading text-navy group-hover:text-accent transition-colors mb-1.5">
            {project.title}
          </h3>
          <p className="text-xs text-charcoal-500 font-medium mb-3">
            {project.industry}
          </p>
          <p className="text-sm text-charcoal-600 leading-relaxed mb-5">
            {project.tagline}
          </p>

          {/* Practical Deliverables Snippet */}
          {deliverables.length > 0 && (
            <div className="space-y-1.5 py-3 px-3.5 bg-surface rounded-lg border border-surface-border mb-5">
              <span className="text-[10px] font-bold text-navy uppercase tracking-wider block mb-1">
                Key Deliverables
              </span>
              {deliverables.slice(0, 2).map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-charcoal-600">
                  <Check className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="leading-tight">{item}</span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {technologies.slice(0, 4).map((tech, i) => (
                <span
                  key={i}
                  className="text-[11px] font-medium bg-surface text-charcoal-600 px-2 py-0.5 rounded border border-surface-border"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 4 && (
                <span className="text-[11px] font-medium text-charcoal-400 px-1 py-0.5">
                  +{technologies.length - 4}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-6 sm:p-7 pt-0 border-t border-surface-borderSubtle mt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onViewDetails && onViewDetails(project)}
          aria-label={`View project details for ${project.title || 'project'}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md py-1 px-1.5 -ml-1.5"
        >
          <span>View Project Details</span>
          <ArrowUpRight className="w-4 h-4 text-accent" />
        </button>

        <span className="text-[11px] text-charcoal-400">
          Campus Grid Showcase
        </span>
      </div>
    </div>
  );
}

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
  ArrowRight,
  Check,
  FileText,
  Sliders,
  Eye,
  Milestone,
  Mail,
  Layers
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import FAQAccordion from '../components/FAQAccordion';
import Reveal from '../components/Reveal';
import { servicesData, serviceFAQs } from '../data/servicesData';

// Map icon string names to Lucide icon components
const serviceIconMap = {
  Globe,
  Code2,
  Smartphone,
  Palette,
  ShoppingBag,
  TrendingUp,
  Search,
  BrainCircuit
};

export default function ServicesPage() {
  const deliveryPillars = [
    {
      step: '01',
      title: 'Requirements Analysis',
      icon: FileText,
      description: 'We clarify business objectives, project constraints, user journeys, and technical feasibility before proposing architecture or writing code.'
    },
    {
      step: '02',
      title: 'Pragmatic Technology Selection',
      icon: Sliders,
      description: 'We choose proven, stable, and well-supported frameworks matching your operational needs rather than chasing short-lived industry trends.'
    },
    {
      step: '03',
      title: 'Usability & Accessibility',
      icon: Eye,
      description: 'We engineer intuitive interfaces with clear visual hierarchy, responsive layouts, and standard accessibility conventions across all screens.'
    },
    {
      step: '04',
      title: 'Transparent Scoping & Phased Delivery',
      icon: Milestone,
      description: 'We structure work into clear, manageable development phases with regular milestone check-ins, straightforward status updates, and no hidden surprises.'
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* SECTION 1 — SERVICES HERO */}
      <section className="bg-white bg-grid-subtle border-b border-surface-border py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-heroUp">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light/70 border border-accent-subtle text-xs sm:text-sm font-semibold text-accent tracking-wide mb-4">
              Services &amp; Capabilities
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold font-heading text-navy tracking-tight leading-[1.15]">
              Digital services built to solve real business challenges.
            </h1>
            <p className="mt-5 text-base sm:text-lg lg:text-xl text-charcoal-600 leading-relaxed font-normal">
              From custom web and mobile applications to operational software and strategic digital marketing, we design and build dependable digital solutions focused on practical business outcomes.
            </p>
            
            {/* Action CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-navy hover:bg-navy-700 text-white text-sm font-semibold transition-all shadow-subtle"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-accent-light" />
              </Link>
              <a
                href="#services-list"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-surface hover:bg-surface-muted text-navy text-sm font-semibold border border-surface-border transition-all"
              >
                <span>Explore All Services</span>
                <Layers className="w-4 h-4 text-accent" />
              </a>
            </div>

            {/* Quick Feature Badges */}
            <div className="mt-12 pt-8 border-t border-surface-border/80 flex flex-wrap justify-center gap-6 text-xs text-charcoal-600">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                8 Core Practices
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                Requirements-First Scoping
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
                Direct Developer Handover
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — SERVICES OVERVIEW (ALL 8 SERVICES) */}
      <section id="services-list" className="py-20 lg:py-28 bg-surface border-b border-surface-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="What We Offer"
            title="Comprehensive Digital Capabilities"
            description="Explore our eight core service practices. Each service is built around a practical understanding of business workflows, maintainable engineering, and clean design."
          />

          {/* Quick Anchor Navigation */}
          <div className="mb-12 p-4 bg-white rounded-2xl border border-surface-border shadow-subtle">
            <span className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider block mb-3">
              Quick Jump to Practice:
            </span>
            <div className="flex flex-wrap gap-2">
              {servicesData.map((svc) => (
                <a
                  key={svc.id}
                  href={`#${svc.id}`}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-surface hover:bg-accent-light hover:text-accent-dark text-charcoal-700 border border-surface-border transition-colors"
                >
                  {svc.title}
                </a>
              ))}
            </div>
          </div>

          {/* Service Cards */}
          <div className="space-y-12 lg:space-y-16">
            {servicesData.map((service, index) => {
              const IconComponent = serviceIconMap[service.icon] || Globe;

              return (
                <Reveal key={service.id} delay={index < 2 ? index * 60 : 0}>
                  <article
                    id={service.id}
                    className="scroll-mt-28 bg-white rounded-3xl border border-surface-border p-6 sm:p-10 lg:p-12 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300"
                  >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Metadata, Title, Description, and Problem/Expectation */}
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-accent-light text-accent flex items-center justify-center flex-shrink-0">
                          <IconComponent className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-accent uppercase tracking-wider block">
                            Service 0{index + 1}
                          </span>
                          <span className="text-xs text-charcoal-400 font-medium">
                            Campus Grid Practice
                          </span>
                        </div>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-navy">
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                        {service.fullDesc}
                      </p>

                      {/* Problem Solved & Client Expectations */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="p-4 sm:p-5 rounded-2xl bg-surface border border-surface-border">
                          <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-500 block mb-1.5">
                            Business Problem Addressed
                          </span>
                          <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-normal">
                            {service.problemSolved}
                          </p>
                        </div>

                        <div className="p-4 sm:p-5 rounded-2xl bg-accent-light/40 border border-accent/20">
                          <span className="text-xs font-semibold uppercase tracking-wider text-accent-dark block mb-1.5">
                            What You Can Expect
                          </span>
                          <p className="text-xs sm:text-sm text-charcoal-800 leading-relaxed font-normal">
                            {service.clientExpectation}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Deliverables & Technologies */}
                    <div className="lg:col-span-5 bg-surface p-6 sm:p-8 rounded-2xl border border-surface-border flex flex-col justify-between space-y-6">
                      <div>
                        <span className="text-xs font-bold text-navy uppercase tracking-wider block mb-3.5">
                          Practical Deliverables
                        </span>
                        <ul className="space-y-2.5">
                          {service.deliverables.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-700 font-normal">
                              <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-surface-border">
                        <span className="text-xs font-semibold text-charcoal-500 block mb-2.5">
                          Common Technologies &amp; Tools
                        </span>
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {service.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="text-xs font-medium bg-white text-charcoal-600 px-2.5 py-1 rounded-lg border border-surface-border"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <Link
                          to="/contact"
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-navy hover:bg-navy-700 text-white text-xs font-semibold transition-colors shadow-subtle"
                        >
                          <span>Inquire about {service.title}</span>
                          <ArrowRight className="w-4 h-4 text-accent-light" />
                        </Link>
                      </div>
                    </div>
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — HOW WE APPROACH PROJECTS */}
      <section className="py-20 lg:py-28 bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Delivery Philosophy"
            title="How We Approach Projects"
            description="Our service delivery model is rooted in disciplined analysis, practical technology selection, and transparent communication."
            centered={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12">
            {deliveryPillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <Reveal key={pillar.step} delay={idx * 70} className="h-full">
                  <div
                    className="bg-surface rounded-3xl border border-surface-border p-6 sm:p-8 flex flex-col justify-between h-full hover:-translate-y-1 hover:border-accent/40 hover:shadow-card transition-all duration-300"
                  >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white text-navy flex items-center justify-center shadow-subtle border border-surface-border">
                        <PillarIcon className="w-6 h-6 text-accent" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold text-accent tracking-wider uppercase bg-accent-light px-2.5 py-1 rounded-full">
                        Pillar {pillar.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-navy mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 lg:py-28 bg-surface border-b border-surface-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Service FAQs"
            title="Common Questions About Our Services"
            description="Clear, straightforward answers about technology selection, multi-service scopes, deliverables, and maintenance."
            centered={true}
          />

          <Reveal>
            <div className="mt-12 bg-white rounded-3xl border border-surface-border p-6 sm:p-10 shadow-card">
              <FAQAccordion items={serviceFAQs} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5 — CLOSING CTA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-navy rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white relative overflow-hidden shadow-card">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-light mb-3">
              Start the Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-heading text-white tracking-tight leading-tight max-w-2xl mx-auto">
              Ready to discuss your project requirements?
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed max-w-xl mx-auto font-normal">
              Tell us what you are planning to build. We will review your goals and provide an honest assessment of how we can help.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white text-sm font-semibold transition-all shadow-subtle"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/20 transition-all"
              >
                <span>View Portfolio Examples</span>
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-white/80">
              <span>Direct inquiries:</span>
              <a
                href="mailto:sameerkhan.builds@gmail.com"
                className="inline-flex items-center gap-1.5 text-accent-light hover:text-white underline underline-offset-2 font-medium transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>sameerkhan.builds@gmail.com</span>
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

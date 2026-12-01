import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageSquare,
  CheckCircle,
  Layout,
  Shield,
  Target,
  Compass,
  Code2,
  Users,
  Mail
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import Reveal from '../components/Reveal';
import { companyValues } from '../data/aboutData';

const valueIcons = {
  MessageSquare,
  CheckCircle,
  Layout,
  Shield
};

export default function AboutPage() {
  const approachPillars = [
    {
      step: "01",
      title: "Discovery & Requirements",
      description: "We understand your operational reality and business goals first, identifying what needs solving before choosing technologies.",
      icon: Compass
    },
    {
      step: "02",
      title: "Usability-First Design",
      description: "We design clean, intuitive wireframes and interactive prototypes so your team can test the user experience before development starts.",
      icon: Users
    },
    {
      step: "03",
      title: "Structured Engineering",
      description: "We write maintainable, well-tested code using modern component architectures, tested thoroughly across phones, tablets, and desktops.",
      icon: Code2
    },
    {
      step: "04",
      title: "Handover & Guidance",
      description: "We guide your team through launch, deliver complete source documentation, and provide agreed post-launch technical assistance.",
      icon: Target
    }
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* 1. ABOUT HERO */}
      <section className="bg-white bg-grid-subtle border-b border-surface-border py-16 lg:py-24 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-heroUp">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light/70 border border-accent-subtle text-xs sm:text-sm font-semibold text-accent tracking-wide uppercase mb-4">
            About Campus Grid
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-navy tracking-tight leading-[1.15]">
            Building digital solutions that help businesses work better.
          </h1>
          <p className="mt-5 text-base sm:text-lg lg:text-xl text-charcoal-600 leading-relaxed font-normal max-w-2xl mx-auto">
            Campus Grid is a software and digital solutions company. We collaborate closely with businesses to design, build, and maintain websites, mobile applications, and custom software that simplify operations and deliver genuine value.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-charcoal-700 hover:text-navy bg-white hover:bg-surface border border-surface-border rounded-full transition-all shadow-subtle hover:border-charcoal-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Explore Our Services</span>
              <ArrowUpRight className="w-4 h-4 text-charcoal-400" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION & PROBLEMS WE SOLVE */}
      <section className="py-20 lg:py-28 bg-surface border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                badge="Who We Are"
                title="A digital partner focused on clarity, usability, and quality"
                className="mb-4"
              />
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                Many businesses struggle with digital projects that run over budget, fail to solve the actual business problem, or feel too complicated for employees and customers to use.
              </p>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                Campus Grid was created to provide a straightforward alternative: engineers and designers who communicate clearly, recommend practical solutions, and deliver clean, dependable software.
              </p>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                Whether you are launching a public customer website, replacing disconnected spreadsheets with a tailored business tool, or building a mobile app for your users, we guide you through each stage with transparency.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-charcoal-600 font-medium">
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  Plain-language communication
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  Clear requirements mapping
                </span>
                <span className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" aria-hidden="true" />
                  Structured delivery milestones
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={80}>
                <div className="bg-white p-6 sm:p-10 rounded-3xl border border-surface-border shadow-card space-y-6">
                <div className="border-b border-surface-border pb-5">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                    What We Stand For
                  </span>
                  <h3 className="text-xl font-bold font-heading text-navy">
                    Building tools people actually find useful
                  </h3>
                  <p className="text-sm text-charcoal-600 mt-2 leading-relaxed font-normal">
                    We measure our work not by artificial complexity, but by how easily your team and customers can accomplish their daily tasks.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-light text-accent flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-heading text-navy">Upfront Scope Definition</h4>
                      <p className="text-xs text-charcoal-500 mt-0.5 leading-relaxed">
                        We define deliverables and architecture carefully so you know what is being built before development starts.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-light text-accent flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-heading text-navy">Interactive Previews Before Coding</h4>
                      <p className="text-xs text-charcoal-500 mt-0.5 leading-relaxed">
                        You review clickable prototypes and interface layouts to confirm functionality before engineering begins.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent-light text-accent flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-heading text-navy">Dependable Handover & Guidance</h4>
                      <p className="text-xs text-charcoal-500 mt-0.5 leading-relaxed">
                        After launch, we provide clear documentation, deployment walkthroughs, and agreed technical assistance.
                      </p>
                    </div>
                  </div>
                </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION & VISION */}
      <section className="py-20 lg:py-28 bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Purpose"
            title="Our Mission & Long-Term Vision"
            description="What guides our daily decisions and how we choose to collaborate with our clients."
            centered={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-stretch">
            {/* Mission Card */}
            <Reveal className="h-full">
              <div className="bg-surface rounded-3xl border border-surface-border p-8 sm:p-10 flex flex-col justify-between h-full hover:border-accent/40 hover:shadow-card transition-all duration-300">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2">
                  Our Mission
                </span>
                <h3 className="text-2xl font-bold font-heading text-navy mb-4 leading-snug">
                  To make high-quality software and digital tools accessible, understandable, and genuinely useful for growing businesses.
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                  We eliminate unnecessary technical jargon, avoid bloated architectures, and engineer digital solutions that save companies time, connect systems reliably, and help them serve their clients effectively.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-surface-border text-xs text-charcoal-500 font-mono font-medium">
                PRACTICAL · RELIABLE · TRANSPARENT
              </div>
              </div>
            </Reveal>

            {/* Vision Card */}
            <Reveal delay={80} className="h-full">
              <div className="bg-white rounded-3xl border border-surface-border border-t-4 border-t-accent p-8 sm:p-10 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all duration-300 h-full">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-2">
                  Our Vision
                </span>
                <h3 className="text-2xl font-bold font-heading text-navy mb-4 leading-snug">
                  To be the digital solutions company known for honest technical advice, dependable software, and thoughtful user experiences.
                </h3>
                <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                  We aim to establish partnerships where clients feel completely informed, confident in their digital assets, and supported by a team that genuinely cares about the durability of what we build.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-surface-border text-xs text-charcoal-500 font-mono font-medium">
                LONG-TERM COLLABORATION · LASTING QUALITY
              </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. OUR APPROACH TO DIGITAL SOLUTIONS */}
      <section id="process" className="py-20 lg:py-28 bg-surface border-b border-surface-border scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Approach"
            title="How we approach requirements, design, and delivery"
            description="A structured, collaborative methodology that turns project ideas into stable, functional digital products."
            centered={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16 items-stretch">
            {approachPillars.map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <Reveal key={pillar.step} delay={idx * 70} className="h-full">
                  <div
                    className="bg-white rounded-2xl border border-surface-border p-7 sm:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-extrabold font-mono text-accent tracking-tight">
                        {pillar.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-navy group-hover:bg-accent-light group-hover:text-accent transition-colors flex-shrink-0">
                        <IconComp className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold font-heading text-navy group-hover:text-accent transition-colors mb-2.5">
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

      {/* 5. COMPANY VALUES */}
      <section className="py-20 lg:py-28 bg-white border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our Values"
            title="The principles that guide how we work"
            description="Four fundamental standards that shape every conversation, project plan, and piece of software we build."
            centered={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16 items-stretch">
            {companyValues.map((val, idx) => {
              const IconComp = valueIcons[val.icon] || CheckCircle;
              return (
                <Reveal key={idx} delay={idx * 70} className="h-full">
                  <div
                    className="bg-white rounded-2xl border border-surface-border p-7 sm:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-navy group-hover:bg-accent-light group-hover:text-accent transition-colors mb-5">
                      <IconComp className="w-6 h-6 text-accent stroke-[1.75]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono font-bold text-accent block mb-1">
                      VALUE 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold font-heading text-navy group-hover:text-accent transition-colors mb-2.5">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                      {val.description}
                    </p>
                  </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-3xl border border-surface-border p-6 sm:p-12 lg:p-16 text-center shadow-card">
            <span className="inline-block text-xs sm:text-sm font-semibold text-accent tracking-wide uppercase mb-3">
              Let's Connect
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy tracking-tight leading-tight max-w-2xl mx-auto">
              Have questions about how we can help your business?
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl mx-auto font-normal">
              Let's have a brief introductory conversation to discuss your goals, answer your questions, and see how our digital solutions fit your needs.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-charcoal-700 hover:text-navy bg-white hover:bg-surface border border-surface-border rounded-full transition-all shadow-subtle hover:border-charcoal-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 text-charcoal-400" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-surface-border flex items-center justify-center gap-2 text-xs text-charcoal-500 font-medium">
              <Mail className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>Direct Inquiries:</span>
              <a href="mailto:sameerkhan.builds@gmail.com" className="text-accent hover:underline font-semibold">
                sameerkhan.builds@gmail.com
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  MessageSquare,
  Layout,
  Globe,
  Smartphone,
  Code2,
  Check,
  Target,
  Users,
  Layers,
  LifeBuoy,
  Compass,
  Palette,
  Rocket
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import FAQAccordion from '../components/FAQAccordion';
import Reveal from '../components/Reveal';
import { servicesData } from '../data/servicesData';
import { portfolioData } from '../data/portfolioData';
import { workingPrinciples, workingProcess, commonFAQs } from '../data/aboutData';

const principleIcons = {
  Target,
  Users,
  Code2,
  MessageSquare,
  Layers,
  LifeBuoy
};

const processIcons = {
  Compass,
  Palette,
  Code2,
  Rocket
};

export default function HomePage() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeWorkflowTab, setActiveWorkflowTab] = useState('web');

  // Top 3 demonstration projects for the homepage showcase
  const featuredProjects = portfolioData.filter(p => p.featured).slice(0, 3);

  // Modal navigation within the featured projects array
  const activeIndex = activeProject
    ? featuredProjects.findIndex(p => p.id === activeProject.id)
    : -1;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < featuredProjects.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      setActiveProject(featuredProjects[activeIndex - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setActiveProject(featuredProjects[activeIndex + 1]);
    }
  };

  const workflowPreviews = {
    web: {
      title: "Fast, Responsive Websites & Customer Portals",
      desc: "Websites that load quickly on phones and desktop browsers, with clean navigation paths that make it easy for visitors to learn about your services and get in touch.",
      items: ["Cross-device responsiveness", "Fast loading performance", "Simple content updates", "Search-friendly architecture"]
    },
    software: {
      title: "Custom Software That Streamlines Operations",
      desc: "Tailored management tools and customer portals that replace slow manual spreadsheets, coordinate your staff, and automate routine business tasks.",
      items: ["Automated workflow tracking", "Secure user role permissions", "Database and API integrations", "Clear documentation and staff guides"]
    },
    mobile: {
      title: "Easy-to-Use iOS & Android Mobile Apps",
      desc: "Mobile applications designed so customers and employees can book visits, submit orders, or access your services effortlessly on their smartphones.",
      items: ["Native iOS & Android compatibility", "Smooth, responsive interactions", "Automated push notifications", "App Store & Google Play launch support"]
    },
    ai: {
      title: "Practical AI & Search Assistants",
      desc: "Internal search tools that find answers across company manuals in seconds, and customer support assistants that handle repetitive inquiries safely.",
      items: ["Private company document indexing", "Fast answers with exact citations", "Strict data privacy boundaries", "Human-in-the-loop oversight"]
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* HERO SECTION — Clean, Human-Centered Corporate Presentation */}
      <section className="bg-white bg-grid-subtle border-b border-surface-border pt-16 pb-20 lg:pt-24 lg:pb-28 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 animate-heroUp">
          {/* Small Blue Brand Label */}
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light/70 border border-accent-subtle text-xs sm:text-sm font-semibold text-accent tracking-wide mb-5">
            Software & Digital Solutions by Campus Grid
          </span>

          {/* Large, Confident Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-navy tracking-tight leading-[1.12]">
            Digital solutions built around your business.
          </h1>

          {/* Short, Natural Supporting Description */}
          <p className="mt-5 text-base sm:text-lg lg:text-xl text-charcoal-600 leading-relaxed font-normal max-w-2xl mx-auto">
            We design and develop websites, software, and digital experiences that help businesses turn ideas into useful products.
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
            </Link>

            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-charcoal-700 hover:text-navy bg-white hover:bg-surface border border-surface-border rounded-full transition-all shadow-subtle hover:border-charcoal-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Our Services</span>
              <ArrowUpRight className="w-4 h-4 text-charcoal-400" aria-hidden="true" />
            </Link>
          </div>

          {/* Workspace Preview Visual Card — "Today at a glance" (Approved Prototype) */}
          <div
            className="mt-12 sm:mt-14 max-w-xl mx-auto bg-white rounded-3xl border border-surface-border shadow-elevated p-4 sm:p-8 text-left transition-all"
            role="region"
            aria-label="Campus Grid Workspace Dashboard Preview"
          >
            {/* Window / Dashboard Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-surface-border">
              <div className="min-w-0">
                <span className="text-xs font-semibold text-accent block">Project Hub</span>
                <h3 className="text-lg sm:text-xl font-bold font-heading text-navy mt-0.5">
                  Today at a glance
                </h3>
              </div>
              <span className="text-xs font-semibold text-accent-dark bg-accent-light px-2.5 py-1 rounded-full border border-accent-subtle flex items-center gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" aria-hidden="true" />
                <span>Live</span>
              </span>
            </div>

            {/* Practical Workspace Items */}
            <div className="mt-5 space-y-3">
              <div className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-accent-light flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                    <Check className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-bold font-heading text-navy block sm:truncate">Client Portal Redesign</span>
                    <span className="text-xs text-charcoal-500 block sm:truncate">Milestone 3 approved by client</span>
                  </div>
                </div>
                <span className="self-start sm:self-center ml-11 sm:ml-0 text-[11px] font-semibold text-accent-dark bg-accent-light px-2.5 py-0.5 rounded-md flex-shrink-0 border border-accent-subtle">
                  Completed
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-accent-light flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-bold font-heading text-navy block sm:truncate">Customer Inquiries</span>
                    <span className="text-xs text-charcoal-500 block sm:truncate">All messages answered in under 24h</span>
                  </div>
                </div>
                <span className="self-start sm:self-center ml-11 sm:ml-0 text-[11px] font-semibold text-accent bg-accent-light px-2.5 py-0.5 rounded-md flex-shrink-0 border border-accent/20">
                  100% Up to date
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-surface/70 border border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
                <div className="flex items-start sm:items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-accent-light flex items-center justify-center text-accent flex-shrink-0" aria-hidden="true">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-bold font-heading text-navy block sm:truncate">Patient Mobile App</span>
                    <span className="text-xs text-charcoal-500 block sm:truncate">Cross-device testing in progress</span>
                  </div>
                </div>
                <span className="self-start sm:self-center ml-11 sm:ml-0 text-[11px] font-semibold text-charcoal-600 bg-surface px-2.5 py-0.5 rounded-md flex-shrink-0 border border-surface-border">
                  Testing
                </span>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="mt-5 pt-4 border-t border-surface-border flex flex-wrap items-center justify-between gap-2 text-xs text-charcoal-500 font-medium">
              <span>Campus Grid Active Workspace</span>
              <span className="text-accent font-semibold">Reliable Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED PRACTICE AREAS STRIP — Inspired by ZamaApp Page 2 */}
      <section className="py-12 bg-surface border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-navy mb-4">
                <Globe className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-base font-bold font-heading text-navy mb-1">Web Platforms</h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Fast, responsive websites that represent your brand and convert visitors into clients.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-navy mb-4">
                <Code2 className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-base font-bold font-heading text-navy mb-1">Custom Software</h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Tailored business tools that streamline daily tasks and replace slow spreadsheets.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-navy mb-4">
                <Smartphone className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-base font-bold font-heading text-navy mb-1">Mobile Apps</h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                iOS and Android applications designed for smooth everyday use by real customers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-subtle">
              <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-navy mb-4">
                <Layout className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-base font-bold font-heading text-navy mb-1">UI/UX Design</h3>
              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                Thoughtful, accessible user interfaces that make complex tasks feel effortless.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW — Comprehensive Digital Capability (Level 4.2) */}
      <section id="services-overview" className="py-20 lg:py-28 bg-white border-b border-surface-border" aria-label="Services Overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-5">
            <SectionHeader
              badge="Our Practice Areas"
              title="All the digital services your business needs"
              description="From websites and custom software to mobile apps and marketing, Campus Grid provides reliable digital solutions built around your goals."
              className="mb-0"
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full px-3 py-1.5 -mr-3"
            >
              <span>Explore all 8 services</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          {/* 8 Consistent Service Cards in Balanced Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {servicesData.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 4) * 60} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>

          {/* Services Section Bottom CTA Bar */}
          <div className="mt-14 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left bg-surface/40 p-6 sm:p-8 rounded-2xl border">
            <div>
              <h4 className="text-base sm:text-lg font-bold font-heading text-navy">
                Looking for a tailored combination of services?
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
                We assemble cross-functional teams covering product strategy, UI/UX design, custom engineering, and search optimization for your exact requirements.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 flex-shrink-0 w-full sm:w-auto"
            >
              <span>View Full Services Catalog</span>
              <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* INTERACTIVE WORKFLOW SWITCHER — Inspired by ZamaApp Page 4 */}
      <section className="py-20 bg-surface border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Built for your workflows"
            title="One partner. Comprehensive digital capability."
            description="Switch between the digital needs your business handles — from public customer storefronts to internal software."
            centered={true}
          />

          {/* Interactive Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {[
              { id: 'web', label: 'Web Development' },
              { id: 'software', label: 'Custom Software' },
              { id: 'mobile', label: 'Mobile Apps' },
              { id: 'ai', label: 'Practical AI Tools' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveWorkflowTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeWorkflowTab === tab.id
                    ? 'bg-navy text-white shadow-subtle'
                    : 'bg-white text-charcoal-600 border border-surface-border hover:border-accent hover:text-navy'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Workflow Card Preview */}
          <Reveal>
            <div className="mt-10 max-w-4xl mx-auto bg-white rounded-3xl border border-surface-border p-5 sm:p-8 lg:p-12 shadow-card">
              <div key={activeWorkflowTab} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fadeIn">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Campus Grid Capability
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-navy">
                  {workflowPreviews[activeWorkflowTab].title}
                </h3>
                <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed font-normal">
                  {workflowPreviews[activeWorkflowTab].desc}
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {workflowPreviews[activeWorkflowTab].items.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-charcoal-700">
                      <Check className="w-4 h-4 text-accent flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
                  >
                    <span>Discuss this solution with our team</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 bg-surface rounded-2xl p-6 border border-surface-border space-y-3">
                <span className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider block">
                  Project Collaboration Approach
                </span>
                <div className="space-y-2 text-xs text-charcoal-600">
                  <div className="p-2.5 bg-white rounded-xl border border-surface-border">
                    ✓ Structured discovery & requirements mapping
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-surface-border">
                    ✓ Interactive wireframes & review milestones
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-surface-border">
                    ✓ Clean, tested component engineering
                  </div>
                  <div className="p-2.5 bg-white rounded-xl border border-surface-border">
                    ✓ Comprehensive handover & deployment guidance
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PROJECTS SHOWCASE (Level 4.3) */}
      <section id="featured-projects" className="py-20 lg:py-28 bg-white border-b border-surface-border" aria-label="Featured Projects Showcase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-14 gap-5">
            <SectionHeader
              badge="Selected Work"
              title="Examples of our work and problem solving"
              description="Explore these demonstration projects to see how we design intuitive user interfaces and build dependable software."
              className="mb-0"
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover transition-colors flex-shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full px-3 py-1.5 -mr-3"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 70} className="h-full">
                <ProjectCard
                  project={project}
                  onViewDetails={(p) => setActiveProject(p)}
                />
              </Reveal>
            ))}
          </div>

          {/* Featured Projects Bottom Action Banner */}
          <div className="mt-14 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-5 bg-surface/40 p-6 sm:p-8 rounded-2xl border text-center sm:text-left">
            <div>
              <h4 className="text-base sm:text-lg font-bold font-heading text-navy">
                Looking for more case studies and examples?
              </h4>
              <p className="text-xs sm:text-sm text-charcoal-600 mt-1 max-w-xl">
                Explore our complete gallery of web applications, mobile platforms, enterprise management systems, and e-commerce solutions.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 flex-shrink-0 w-full sm:w-auto"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — 6 Core Working Principles (Level 4.4) */}
      <section id="why-choose-us" className="py-20 lg:py-28 bg-surface border-b border-surface-border" aria-label="Why Choose Campus Grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Why Choose Us"
            title="Practical principles that guide our work"
            description="We approach every engagement with clear working principles focused on practical business outcomes, quality engineering, and honest partnership."
            centered={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16 items-stretch">
            {workingPrinciples.map((item, idx) => {
              const IconComp = principleIcons[item.icon] || Code2;
              return (
                <Reveal key={item.number} delay={(idx % 3) * 70} className="h-full">
                  <div
                    className="bg-white rounded-2xl border border-surface-border p-7 sm:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group"
                  >
                  <div>
                    {/* Header with Icon and Principle Index */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-navy group-hover:bg-accent-light group-hover:text-accent transition-colors">
                        <IconComp className="w-6 h-6 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono font-bold text-accent bg-accent-light/60 px-2.5 py-1 rounded-md border border-accent/20">
                        {item.number} / PRINCIPLE
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-navy group-hover:text-accent transition-colors mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKING PROCESS — 4-Stage Connected Workflow (Level 4.5) */}
      <section id="working-process" className="py-20 lg:py-28 bg-white border-b border-surface-border" aria-label="Our Working Process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="How We Work"
            title="A clear, predictable four-step process"
            description="We keep every project organized, transparent, and on schedule so you always know what comes next."
            centered={true}
          />

          {/* Connected Process Flow */}
          <div className="relative mt-12 sm:mt-16">
            {/* Subtle horizontal connecting line on desktop */}
            <div className="hidden lg:block absolute top-14 left-16 right-16 h-0.5 bg-surface-border -z-0" aria-hidden="true" />

            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch list-none p-0 m-0">
              {workingProcess.map((step, idx) => {
                const IconComp = processIcons[step.icon] || Code2;
                return (
                  <li key={step.step} className="h-full">
                    <Reveal delay={idx * 70} className="h-full">
                      <div className="relative bg-surface rounded-2xl border border-surface-border p-7 sm:p-8 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between h-full group">
                    <div>
                      {/* Step Number & Icon Header */}
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-3xl font-extrabold font-mono text-accent tracking-tight">
                          {step.step}
                        </span>
                        <div className="w-11 h-11 rounded-xl bg-white border border-surface-border flex items-center justify-center text-navy group-hover:bg-accent-light group-hover:text-accent group-hover:border-accent/30 transition-colors shadow-subtle flex-shrink-0">
                          <IconComp className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
                        </div>
                      </div>

                      {/* Phase Label & Title */}
                      <span className="text-xs font-mono font-bold text-charcoal-400 uppercase tracking-wider block mb-1.5">
                        {step.phase}
                      </span>
                      <h3 className="text-xl font-bold font-heading text-navy group-hover:text-accent transition-colors mb-3 leading-snug">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-sm text-charcoal-600 leading-relaxed font-normal">
                        {step.description}
                      </p>
                    </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQS SECTION — Interactive Accordion (Level 4.6) */}
      <section id="faqs" className="py-20 lg:py-28 bg-surface border-b border-surface-border" aria-label="Frequently Asked Questions">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Frequently Asked Questions"
            title="Common questions about working with Campus Grid"
            description="Clear, realistic answers about our digital solutions, development methodology, and getting started."
            centered={true}
          />

          <Reveal>
            <div className="mt-12 bg-white rounded-3xl border border-surface-border p-6 sm:p-10 shadow-card">
            <FAQAccordion items={commonFAQs} />

            {/* In-Section Contact CTA */}
            <div className="mt-8 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h4 className="text-base font-bold font-heading text-navy">
                  Have a question not answered here?
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-600 mt-0.5">
                  Reach out directly to discuss your specific requirements or technical questions.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 flex-shrink-0 w-full sm:w-auto"
              >
                <span>Ask a Question</span>
                <ArrowRight className="w-4 h-4 text-accent-light" aria-hidden="true" />
              </Link>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CONTACT CTA SECTION (Level 4.7) */}
      <section id="contact-cta" className="py-20 lg:py-28 bg-white border-b border-surface-border" aria-label="Start a Project">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-surface rounded-3xl border border-surface-border p-8 sm:p-14 lg:p-16 text-center relative overflow-hidden shadow-card">
            {/* Small Brand Pill */}
            <span className="inline-block text-xs sm:text-sm font-semibold text-accent tracking-wide uppercase mb-3">
              Campus Grid Partnership
            </span>

            {/* Confident, Human-Centered Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-navy tracking-tight leading-[1.15] max-w-2xl mx-auto">
              Have a project in mind? Let's build something meaningful.
            </h2>

            {/* Clear Supporting Description */}
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl mx-auto font-normal">
              Tell us what you're planning. Let's discuss your requirements and explore the right digital solution for your business.
            </p>

            {/* Action Buttons: Primary & Secondary */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <span>Start a Project</span>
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

            {/* Reassurance Tags */}
            <div className="mt-8 pt-6 border-t border-surface-border/60 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-charcoal-500 font-medium">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Tailored business scope</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Transparent communication</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>Structured milestone delivery</span>
              </span>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
        currentIndex={activeIndex}
        totalProjects={featuredProjects.length}
      />
    </div>
  );
}

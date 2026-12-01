import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Info,
  Layers,
  FolderOpen,
  RotateCcw,
  Mail
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';
import Reveal from '../components/Reveal';
import { portfolioData } from '../data/portfolioData';

export default function PortfolioPage() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filterCategories = [
    'All',
    'Web Development',
    'Software Development',
    'Mobile App Development',
    'AI Solutions',
    'E-commerce Solutions',
    'UI/UX Design'
  ];

  const filteredProjects = selectedFilter === 'All'
    ? portfolioData
    : portfolioData.filter(p => p.category === selectedFilter);

  // Modal navigation within the currently filtered project list
  const activeIndex = activeProject
    ? filteredProjects.findIndex(p => p.id === activeProject.id)
    : -1;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex >= 0 && activeIndex < filteredProjects.length - 1;

  const handlePrev = () => {
    if (hasPrev) {
      setActiveProject(filteredProjects[activeIndex - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext) {
      setActiveProject(filteredProjects[activeIndex + 1]);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* SECTION 1 — PORTFOLIO HERO */}
      <section className="bg-white bg-grid-subtle border-b border-surface-border py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-heroUp">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light/70 border border-accent-subtle text-xs sm:text-sm font-semibold text-accent tracking-wide mb-4">
              Work &amp; Case Studies
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold font-heading text-navy tracking-tight leading-[1.15]">
              Demonstration projects showcasing our technical capabilities.
            </h1>
            <p className="mt-5 text-base sm:text-lg lg:text-xl text-charcoal-600 leading-relaxed font-normal">
              Explore these functional concepts and case studies illustrating how we design user interfaces, structure clean code, and build practical digital solutions across diverse business domains.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-navy hover:bg-navy-700 text-white text-sm font-semibold transition-all shadow-subtle"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4 text-accent-light" />
              </Link>
              <a
                href="#portfolio-projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-surface hover:bg-surface-muted text-navy text-sm font-semibold border border-surface-border transition-all"
              >
                <span>Browse All Projects</span>
                <Layers className="w-4 h-4 text-accent" />
              </a>
            </div>

            {/* Demonstration Transparency Notice */}
            <div className="mt-10 p-4 rounded-2xl bg-surface border border-surface-border flex items-start sm:items-center gap-3 text-left">
              <Info className="w-5 h-5 text-accent flex-shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-normal">
                <strong className="text-navy font-semibold">Demonstration Portfolio Notice:</strong> The case studies below are conceptual demonstration projects and technical prototypes developed to illustrate our UI/UX standards, code architecture, and problem-solving methodology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 & 3 — PROJECT SHOWCASE & CATEGORY FILTERS */}
      <section id="portfolio-projects" className="py-16 sm:py-20 lg:py-28 bg-surface border-b border-surface-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Project Catalog"
            title="Featured Demonstration Projects"
            description="Filter by category to explore specific digital products, architectural patterns, and technology stacks."
          />

          {/* Category Filter Bar */}
          <div className="mt-8 mb-8">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex items-center gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            >
              {filterCategories.map((category) => {
                const isSelected = selectedFilter === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedFilter(category)}
                    className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? 'bg-navy text-white border-navy shadow-subtle'
                        : 'bg-white text-charcoal-700 border-surface-border hover:border-accent hover:text-navy'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Results Counter & Reset Filter Option */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-4 text-xs sm:text-sm text-charcoal-500 font-medium pt-3 border-t border-surface-border">
              <span className="leading-relaxed">
                Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
                {selectedFilter !== 'All' && (
                  <span className="text-charcoal-700 font-semibold"> in &ldquo;{selectedFilter}&rdquo;</span>
                )}
              </span>

              {selectedFilter !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSelectedFilter('All')}
                  className="inline-flex items-center gap-1.5 text-accent hover:text-navy transition-colors font-medium text-xs self-start sm:self-auto py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Show All Projects</span>
                </button>
              )}
            </div>
          </div>

          {/* Projects Grid or Empty State */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredProjects.map((project, idx) => (
                <Reveal key={project.id} delay={(idx % 3) * 70} className="h-full">
                  <ProjectCard
                    project={project}
                    onViewDetails={(p) => setActiveProject(p)}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-surface-border p-6 sm:p-12 text-center max-w-xl mx-auto shadow-subtle">
              <div className="w-14 h-14 rounded-2xl bg-surface text-accent flex items-center justify-center mx-auto mb-4 border border-surface-border">
                <FolderOpen className="w-7 h-7" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold font-heading text-navy mb-2">
                No projects found in this category
              </h3>
              <p className="text-sm text-charcoal-600 leading-relaxed font-normal mb-6">
                We haven&apos;t published a demonstration case for this specific category yet. Reset the filter to view all available demonstration projects.
              </p>
              <button
                type="button"
                onClick={() => setSelectedFilter('All')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-navy hover:bg-navy-700 text-white text-xs font-semibold transition-all shadow-subtle"
              >
                <span>View All Projects</span>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4 — PROJECT DETAILS MODAL */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasPrev={hasPrev}
        hasNext={hasNext}
        currentIndex={activeIndex}
        totalProjects={filteredProjects.length}
      />

      {/* SECTION 5 — CLOSING CTA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-navy rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white relative overflow-hidden shadow-card">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-light mb-3">
              Start the Conversation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-heading text-white tracking-tight leading-tight max-w-2xl mx-auto">
              Have a project in mind? Let&apos;s build something dependable.
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed max-w-xl mx-auto font-normal">
              Tell us what you are planning. We will explore your requirements, suggest the most practical technical architecture, and discuss transparent next steps.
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
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/20 transition-all"
              >
                <span>Explore Our Services</span>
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

import React, { useEffect, useRef } from 'react';
import { X, Check, ArrowRight, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  currentIndex = 0,
  totalProjects = 0
}) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const triggerRef = useRef(null);

  // 1. Capture previously focused element when modal opens
  useEffect(() => {
    if (project && !triggerRef.current) {
      triggerRef.current = document.activeElement;
    }
  }, [project]);

  // 2. Move focus into modal on mount (preferring close button) and restore focus on close
  useEffect(() => {
    if (!project) return;

    const timer = setTimeout(() => {
      if (closeButtonRef.current) {
        closeButtonRef.current.focus();
      } else if (modalRef.current) {
        modalRef.current.focus();
      }
    }, 40);

    return () => {
      clearTimeout(timer);
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus();
        triggerRef.current = null;
      }
    };
  }, [project]);

  // 3. Handle Keyboard Interactions: Escape, Focus Trap (Tab / Shift+Tab), and Left/Right navigation
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      // Do not hijack arrow keys if user is in an input or text control
      const activeTag = document.activeElement?.tagName;
      const isInputFocused = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag);

      if (!isInputFocused) {
        if (e.key === 'ArrowLeft' && hasPrev && onPrev) {
          e.preventDefault();
          onPrev();
          return;
        } else if (e.key === 'ArrowRight' && hasNext && onNext) {
          e.preventDefault();
          onNext();
          return;
        }
      }

      // Trap Tab and Shift+Tab inside modal dialog
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement || !modalRef.current.contains(document.activeElement)) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, hasPrev, hasNext, onPrev, onNext]);

  // 4. Lock body scroll while modal is active
  useEffect(() => {
    if (project) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [project]);

  if (!project) return null;

  const deliverables = Array.isArray(project.deliverablesList) ? project.deliverablesList : [];
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-navy-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
    >
      <div
        ref={modalRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-elevated border border-surface-border relative focus:outline-none animate-modalIn"
      >
        {/* Modal Header */}
        <div className="bg-navy p-5 sm:p-8 text-white relative">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-navy-700 text-accent-light border border-accent/20 max-w-full">
              <span className="truncate">{project.category} · Demonstration Case</span>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ml-auto sm:ml-0">
              {totalProjects > 1 && (
                <div className="flex items-center gap-1 bg-navy-700/80 rounded-full p-1 border border-white/10 text-xs">
                  <button
                    type="button"
                    onClick={onPrev}
                    disabled={!hasPrev}
                    className={`min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] inline-flex items-center justify-center p-1.5 rounded-full transition-colors ${
                      hasPrev
                        ? 'text-white hover:bg-navy-600 focus:outline-none focus:ring-2 focus:ring-accent'
                        : 'text-charcoal-400 opacity-40 cursor-not-allowed'
                    }`}
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-[11px] font-medium text-white/80">
                    {currentIndex + 1} / {totalProjects}
                  </span>
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!hasNext}
                    className={`min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] inline-flex items-center justify-center p-1.5 rounded-full transition-colors ${
                      hasNext
                        ? 'text-white hover:bg-navy-600 focus:outline-none focus:ring-2 focus:ring-accent'
                        : 'text-charcoal-400 opacity-40 cursor-not-allowed'
                    }`}
                    aria-label="Next project"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              <button
                ref={closeButtonRef}
                onClick={onClose}
                type="button"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 rounded-full text-charcoal-300 hover:text-white hover:bg-navy-700 transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label="Close modal dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-bold tracking-tight font-heading">
            {project.title}
          </h3>
          <p className="text-sm text-charcoal-300 mt-2 max-w-xl font-normal leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Transparent Demonstration Notice */}
          <div className="p-3.5 bg-surface-muted rounded-xl border border-surface-border flex items-start gap-3 text-xs text-charcoal-600">
            <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
            <div>
              <strong className="text-navy font-semibold">Demonstration Concept:</strong> This case study illustrates how Campus Grid structures technical architectures, user interfaces, and business workflows. It is presented as a demonstration project.
            </div>
          </div>

          {/* Project Overview */}
          <div>
            <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2 font-heading">
              Project Overview
            </h4>
            <p className="text-sm text-charcoal-700 leading-relaxed font-normal">
              {project.overview}
            </p>
          </div>

          {/* Challenge and Solution */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-surface border border-surface-border">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal-600 block mb-1.5">
                The Business Challenge
              </span>
              <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-normal">
                {project.problem}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-accent-light/50 border border-accent/30">
              <span className="text-xs font-bold uppercase tracking-wider text-accent-dark block mb-1.5">
                How We Solved It
              </span>
              <p className="text-xs sm:text-sm text-charcoal-800 leading-relaxed font-normal">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Delivered Features */}
          {deliverables.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-3 font-heading">
                Features &amp; Deliverables
              </h4>
              <div className="space-y-2">
                {deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-charcoal-700">
                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Used */}
          {technologies.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-navy uppercase tracking-wider mb-2.5 font-heading">
                Technologies &amp; Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-surface text-charcoal-700 text-xs font-medium border border-surface-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-surface p-5 px-6 sm:px-8 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            {totalProjects > 1 ? (
              <div className="flex items-center gap-1.5 text-xs text-charcoal-600">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                    hasPrev
                      ? 'bg-white border-surface-border text-navy hover:bg-surface'
                      : 'bg-surface border-surface-border/50 text-charcoal-400 cursor-not-allowed opacity-60'
                  }`}
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <span className="px-2 text-charcoal-500 font-medium text-xs">
                  {currentIndex + 1} of {totalProjects}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent ${
                    hasNext
                      ? 'bg-white border-surface-border text-navy hover:bg-surface'
                      : 'bg-surface border-surface-border/50 text-charcoal-400 cursor-not-allowed opacity-60'
                  }`}
                  aria-label="Next project"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <span className="text-xs text-charcoal-500">
                Campus Grid Demonstration Showcase
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              type="button"
              className="min-h-[44px] px-5 py-2.5 inline-flex items-center justify-center text-xs font-semibold text-charcoal-600 hover:text-navy rounded-full border border-surface-border hover:bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
            >
              Close
            </button>
            <Link
              to="/contact"
              onClick={onClose}
              className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-navy hover:bg-navy-700 rounded-full transition-colors shadow-subtle focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Discuss a Similar Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const toggleButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const wasOpenRef = useRef(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const closeMenu = () => setIsOpen(false);

  // Manage focus when drawer opens and closes
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      if (drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length > 0) {
          const timeoutId = setTimeout(() => {
            focusableElements[0].focus();
          }, 40);
          return () => clearTimeout(timeoutId);
        }
      }
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      if (toggleButtonRef.current) {
        toggleButtonRef.current.focus();
      }
    }
  }, [isOpen]);

  // Handle Escape key and focus trapping inside open drawer
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          // Shift + Tab: if on first element, wrap to last
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab: if on last element, wrap to first
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  // Close mobile drawer when resizing up to tablet/desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-surface-border transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 lg:gap-6 h-20">
          {/* Logo & Company Name */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              aria-label="Campus Grid homepage"
              className="inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-lg"
            >
              <img
                src="/images/campus-grid-logo.webp"
                alt="Campus Grid"
                width={550}
                height={548}
                className="h-10 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105 flex-shrink-0"
              />
              <span className="font-heading font-bold text-navy text-base sm:text-lg lg:text-xl tracking-tight whitespace-nowrap">
                Campus Grid
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex flex-1 items-center justify-center md:space-x-0.5 lg:space-x-1.5 min-w-0" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-2.5 lg:px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                    isActive
                      ? 'text-navy font-semibold bg-surface'
                      : 'text-charcoal-600 hover:text-navy hover:bg-surface/60'
                  }`}
                >
                  {link.name}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop Action: Clean Rounded Pill Button */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-4 lg:px-5 py-2.5 text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full whitespace-nowrap transition-all shadow-subtle hover:shadow-card focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              <span>Get started</span>
              <ArrowRight className="w-4 h-4 text-accent-light" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              ref={toggleButtonRef}
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-xl text-charcoal-600 hover:text-navy hover:bg-surface focus:outline-none focus:ring-2 focus:ring-accent"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 top-20 bg-navy-950/40 backdrop-blur-sm z-40 md:hidden animate-fadeIn"
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Dropdown Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="relative z-50 md:hidden border-b border-surface-border bg-white shadow-elevated animate-fadeIn max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <div className="px-4 pt-3 pb-6 space-y-1 sm:px-6">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-base font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'bg-surface text-navy font-semibold border-l-4 border-accent'
                      : 'text-charcoal-700 hover:bg-surface hover:text-navy'
                  }`}
                >
                  {link.name}
                </NavLink>
              );
            })}

            <div className="pt-4 border-t border-surface-border mt-3">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-base font-semibold text-white bg-navy hover:bg-navy-700 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                <span>Get started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

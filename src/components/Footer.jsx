import React from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Logo from './Logo';
import { SocialLinks } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-surface-border text-charcoal" role="contentinfo">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column (2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo imgClassName="h-14 sm:h-16" />
            <p className="text-charcoal-600 text-sm leading-relaxed max-w-sm mt-3 font-normal">
              Campus Grid is a software and digital solutions company. We design and build websites, mobile apps, and custom software that help businesses work better and grow.
            </p>

            <div className="pt-2">
              <span className="text-xs font-semibold text-charcoal-400 uppercase tracking-wider block mb-2">
                Core Practices
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Web Development', 'Custom Software', 'Mobile Apps', 'UI/UX Design', 'E-commerce', 'AI Tools'].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 text-xs font-medium bg-surface text-charcoal-700 rounded-lg border border-surface-border"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Services Column (All 8 Services) */}
          <nav aria-label="Services Links">
            <h4 className="text-navy text-sm font-bold font-heading mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-charcoal-600">
              <li>
                <Link to="/services#web-development" className="hover:text-accent transition-colors">Web Development</Link>
              </li>
              <li>
                <Link to="/services#software-development" className="hover:text-accent transition-colors">Software Development</Link>
              </li>
              <li>
                <Link to="/services#mobile-development" className="hover:text-accent transition-colors">Mobile App Development</Link>
              </li>
              <li>
                <Link to="/services#ui-ux-design" className="hover:text-accent transition-colors">UI/UX Design</Link>
              </li>
              <li>
                <Link to="/services#ecommerce-solutions" className="hover:text-accent transition-colors">E-commerce Solutions</Link>
              </li>
              <li>
                <Link to="/services#digital-marketing" className="hover:text-accent transition-colors">Digital Marketing</Link>
              </li>
              <li>
                <Link to="/services#seo-services" className="hover:text-accent transition-colors">SEO Services</Link>
              </li>
              <li>
                <Link to="/services#ai-solutions" className="hover:text-accent transition-colors">AI Solutions</Link>
              </li>
            </ul>
          </nav>

          {/* Company Column */}
          <nav aria-label="Company Links">
            <h4 className="text-navy text-sm font-bold font-heading mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-charcoal-600">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/about#process" className="hover:text-accent transition-colors">Working Process</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent transition-colors">All Services</Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-accent transition-colors">Portfolio Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
              </li>
            </ul>
          </nav>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-navy text-sm font-bold font-heading mb-4">
              Contact & Inquiries
            </h4>
            <ul className="space-y-4 text-sm text-charcoal-600">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-charcoal-400">Email Address</span>
                  <a
                    href="mailto:sameerkhan.builds@gmail.com"
                    className="hover:text-accent transition-colors font-medium text-xs break-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    sameerkhan.builds@gmail.com
                  </a>
                </div>
              </li>
              <li className="pt-2">
                <span className="text-xs text-charcoal-400 block mb-2">Connect</span>
                <SocialLinks />
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-10 border-t border-surface-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-charcoal-500">
          <div>
            <p>© 2026 Campus Grid. All rights reserved.</p>
            <p className="mt-0.5 text-charcoal-400 text-[11px]">
              Visual Design Prototype: Sample projects are illustrative demonstration cases for layout review.
            </p>
          </div>

          <div className="flex items-center space-x-6 text-xs text-charcoal-600">
            <Link to="/about" className="hover:text-accent transition-colors">About Campus Grid</Link>
            <Link to="/contact" className="hover:text-accent transition-colors">Start a Project</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

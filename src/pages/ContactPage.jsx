import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  Info,
  ArrowRight,
  ClipboardCheck,
  MessagesSquare,
  FileText,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { SocialLinks } from '../components/SocialIcons';
import Reveal from '../components/Reveal';
import { servicesData } from '../data/servicesData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    service: 'Web Development',
    budget: '$5,000 – $10,000',
    message: ''
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validatedData, setValidatedData] = useState(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const budgetOptions = [
    'Under $5,000',
    '$5,000 – $10,000',
    '$10,000 – $25,000',
    '$25,000+',
    'Flexible / Undetermined'
  ];

  const nextSteps = [
    {
      step: '01',
      title: 'Requirement Assessment',
      icon: ClipboardCheck,
      description: 'We review your project goals, technical scope, and target timeframe to assess mutual fit and domain alignment.'
    },
    {
      step: '02',
      title: 'Exploratory Discussion',
      icon: MessagesSquare,
      description: 'We organize a focused discussion to answer questions, explore architectural options, and clarify deliverables.'
    },
    {
      step: '03',
      title: 'Detailed Proposal',
      icon: FileText,
      description: 'If both parties decide to proceed, we deliver a written project scope outlining milestones, timelines, and transparent pricing.'
    }
  ];

  // Validation function
  const validate = (data) => {
    const errs = {};

    if (!data.fullName.trim()) {
      errs.fullName = 'Please enter your full name.';
    } else if (data.fullName.trim().length < 2) {
      errs.fullName = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      errs.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }

    if (!data.service) {
      errs.service = 'Please select a primary service.';
    }

    if (!data.message.trim()) {
      errs.message = 'Please provide details about your project or question.';
    } else if (data.message.trim().length < 10) {
      errs.message = 'Please write at least 10 characters so we can understand your request.';
    }

    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate(formData));
  };

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (touched[field]) {
      setErrors(validate(updated));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const allTouched = {
      fullName: true,
      email: true,
      service: true,
      message: true
    };
    setTouched(allTouched);
    setSubmitAttempted(true);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    const errorKeys = Object.keys(validationErrors);
    if (errorKeys.length === 0) {
      setIsSubmitting(true);
      // Simulate quick client processing
      setTimeout(() => {
        setIsSubmitting(false);
        setValidatedData({ ...formData });
      }, 400);
    } else {
      // Find the first invalid field in DOM order and move focus to it
      const fieldOrder = ['fullName', 'email', 'service', 'message'];
      const firstInvalidField = fieldOrder.find((field) => validationErrors[field]);
      if (firstInvalidField) {
        const inputElement = document.getElementById(firstInvalidField);
        if (inputElement && typeof inputElement.focus === 'function') {
          inputElement.focus();
        }
      }
    }
  };

  // Generate mailto link with encoded form content
  const generateMailtoUrl = (data) => {
    const recipient = 'sameerkhan.builds@gmail.com';
    const subject = encodeURIComponent(`Project Inquiry: ${data.service} — ${data.fullName}`);
    const bodyText = [
      `Full Name: ${data.fullName}`,
      `Email Address: ${data.email}`,
      data.company ? `Company: ${data.company}` : null,
      `Service Needed: ${data.service}`,
      `Estimated Budget: ${data.budget}`,
      '',
      'Project Details:',
      data.message
    ]
      .filter((line) => line !== null)
      .join('\n');

    return `mailto:${recipient}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleReset = () => {
    setValidatedData(null);
    setFormData({
      fullName: '',
      email: '',
      company: '',
      service: 'Web Development',
      budget: '$5,000 – $10,000',
      message: ''
    });
    setTouched({});
    setErrors({});
    setSubmitAttempted(false);
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* SECTION 1 — CONTACT HERO */}
      <section className="bg-white bg-grid-subtle border-b border-surface-border py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-heroUp">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-accent-light/70 border border-accent-subtle text-xs sm:text-sm font-semibold text-accent tracking-wide mb-4">
              Contact &amp; Inquiries
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold font-heading text-navy tracking-tight leading-[1.15]">
              Let&apos;s discuss your project.
            </h1>
            <p className="mt-5 text-base sm:text-lg lg:text-xl text-charcoal-600 leading-relaxed font-normal">
              Whether you have a detailed specification ready or an early-stage concept, we are prepared to review your requirements, explore technical options, and determine the right solution.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 & 3 — CONTACT INFORMATION & INQUIRY FORM */}
      <section className="py-16 sm:py-20 lg:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column (7 cols): Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-6 sm:p-10 lg:p-12 rounded-3xl border border-surface-border shadow-card">
                <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                  Inquiry Form
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-heading text-navy mb-2">
                  Send a Project Inquiry
                </h2>
                <p className="text-sm text-charcoal-600 mb-8 font-normal leading-relaxed">
                  Provide an overview of what you are planning. All fields marked with an asterisk (<span className="text-accent">*</span>) are required.
                </p>

                {validatedData ? (
                  /* Validated Review & Direct Send State */
                  <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-surface-border space-y-6 animate-fadeIn">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-subtle">
                        <CheckCircle className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-heading text-navy">
                          Inquiry Details Validated
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal-600 mt-1 leading-relaxed">
                          Your information has been verified locally. Because this visual prototype operates without a backend mail server, please click the button below to launch your email client with these details pre-filled.
                        </p>
                      </div>
                    </div>

                    {/* Form Summary Card */}
                    <div className="bg-white p-5 rounded-xl border border-surface-border space-y-2.5 text-xs text-charcoal-700">
                      <div>
                        <strong className="text-navy">Name:</strong> {validatedData.fullName}
                      </div>
                      <div>
                        <strong className="text-navy">Email:</strong> {validatedData.email}
                      </div>
                      {validatedData.company && (
                        <div>
                          <strong className="text-navy">Company:</strong> {validatedData.company}
                        </div>
                      )}
                      <div>
                        <strong className="text-navy">Service Needed:</strong> {validatedData.service}
                      </div>
                      <div>
                        <strong className="text-navy">Estimated Budget:</strong> {validatedData.budget}
                      </div>
                      <div className="pt-2 border-t border-surface-border">
                        <strong className="text-navy block mb-1">Project Details:</strong>
                        <p className="text-charcoal-600 whitespace-pre-wrap leading-relaxed">
                          {validatedData.message}
                        </p>
                      </div>
                    </div>

                    {/* Email Action & Reset Options */}
                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                      <a
                        href={generateMailtoUrl(validatedData)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-navy hover:bg-navy-700 text-white text-xs font-semibold transition-all shadow-subtle"
                      >
                        <Mail className="w-4 h-4 text-accent-light" aria-hidden="true" />
                        <span>Send via Email Client</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white hover:bg-surface text-charcoal-700 text-xs font-semibold border border-surface-border transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit Details / Reset</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Standard Accessible Form */
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Screen Reader Live Region for Form Validation */}
                    <div role="status" aria-live="polite" className="sr-only">
                      {submitAttempted && Object.keys(errors).length > 0 && (
                        `The form has ${Object.keys(errors).length} invalid required field${
                          Object.keys(errors).length > 1 ? 's' : ''
                        }.`
                      )}
                    </div>

                    {/* Visible Validation Summary Alert on Failed Submission */}
                    {submitAttempted && Object.keys(errors).length > 0 && (
                      <div
                        role="alert"
                        tabIndex={-1}
                        className="p-4 rounded-xl bg-accent-light/60 border border-accent text-navy text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn"
                      >
                        <AlertCircle className="w-4 h-4 text-accent-dark mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <div>
                          <span className="font-semibold block mb-1">
                            Please correct the {Object.keys(errors).length} highlighted error{Object.keys(errors).length > 1 ? 's' : ''} to continue:
                          </span>
                          <ul className="list-disc list-inside space-y-0.5 text-charcoal-700">
                            {Object.entries(errors).map(([field, msg]) => (
                              <li key={field}>{msg}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                        >
                          Full Name <span className="text-accent">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(touched.fullName && errors.fullName)}
                          aria-describedby={touched.fullName && errors.fullName ? 'fullName-error' : undefined}
                          value={formData.fullName}
                          onChange={(e) => handleChange('fullName', e.target.value)}
                          onBlur={() => handleBlur('fullName')}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none ${
                            touched.fullName && errors.fullName
                              ? 'border-navy bg-surface focus:ring-2 focus:ring-accent'
                              : 'border-surface-border bg-white focus:ring-2 focus:ring-accent focus:border-transparent'
                          }`}
                        />
                        {touched.fullName && errors.fullName && (
                          <p id="fullName-error" className="mt-1.5 text-xs text-navy font-medium flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                        >
                          Email Address <span className="text-accent">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(touched.email && errors.email)}
                          aria-describedby={touched.email && errors.email ? 'email-error' : undefined}
                          value={formData.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          onBlur={() => handleBlur('email')}
                          placeholder="name@company.com"
                          className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none ${
                            touched.email && errors.email
                              ? 'border-navy bg-surface focus:ring-2 focus:ring-accent'
                              : 'border-surface-border bg-white focus:ring-2 focus:ring-accent focus:border-transparent'
                          }`}
                        />
                        {touched.email && errors.email && (
                          <p id="email-error" className="mt-1.5 text-xs text-navy font-medium flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Company Name & Estimated Budget */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="company"
                          className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                        >
                          Company Name <span className="text-charcoal-400 font-normal lowercase">(optional)</span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={(e) => handleChange('company', e.target.value)}
                          placeholder="Your Organization"
                          className="w-full px-4 py-3 rounded-xl border border-surface-border bg-white text-sm focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                        >
                          Estimated Budget <span className="text-charcoal-400 font-normal lowercase">(optional)</span>
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={(e) => handleChange('budget', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-surface-border bg-white text-sm focus:ring-2 focus:ring-accent focus:border-transparent transition-all outline-none text-charcoal-700"
                        >
                          {budgetOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                      >
                        Service Interested In <span className="text-accent">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        aria-required="true"
                        aria-invalid={Boolean(touched.service && errors.service)}
                        aria-describedby={touched.service && errors.service ? 'service-error' : undefined}
                        value={formData.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        onBlur={() => handleBlur('service')}
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none ${
                          touched.service && errors.service
                            ? 'border-navy bg-surface focus:ring-2 focus:ring-accent'
                            : 'border-surface-border bg-white text-charcoal-700 focus:ring-2 focus:ring-accent focus:border-transparent'
                        }`}
                      >
                        <option value="">Select a service practice...</option>
                        {servicesData.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                      {touched.service && errors.service && (
                        <p id="service-error" className="mt-1.5 text-xs text-navy font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                          <span>{errors.service}</span>
                        </p>
                      )}
                    </div>

                    {/* Project Overview / Details */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-2"
                      >
                        Project Details or Questions <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(touched.message && errors.message)}
                        aria-describedby={touched.message && errors.message ? 'message-error' : undefined}
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        onBlur={() => handleBlur('message')}
                        placeholder="Tell us about what you want to build, existing systems, target deadlines, or specific problems you need to solve..."
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all outline-none ${
                          touched.message && errors.message
                            ? 'border-navy bg-surface focus:ring-2 focus:ring-accent'
                            : 'border-surface-border bg-white focus:ring-2 focus:ring-accent focus:border-transparent'
                        }`}
                      />
                      {touched.message && errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-navy font-medium flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Form Submission Integrity Notice */}
                    <div className="p-3.5 bg-surface rounded-xl border border-surface-border flex items-start gap-2.5 text-xs text-charcoal-600">
                      <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <span>
                        Submitting validates your project details locally. You can then review and transmit your inquiry directly via your email client.
                      </span>
                    </div>

                    {/* Submit Button */}
                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs sm:text-sm font-semibold text-white bg-navy hover:bg-navy-700 active:bg-navy-900 rounded-full transition-all shadow-subtle focus:outline-none focus:ring-2 focus:ring-accent ${
                          isSubmitting ? 'opacity-70 cursor-wait' : ''
                        }`}
                      >
                        <Send className="w-4 h-4 text-accent-light" aria-hidden="true" />
                        <span>{isSubmitting ? 'Validating Details...' : 'Review & Prepare Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Right Column (5 cols): Verified Direct Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Email Card */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-surface-border shadow-card space-y-6">
                <h3 className="text-lg font-bold font-heading text-navy border-b border-surface-border pb-4">
                  Direct Contact Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-accent-light text-accent flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs text-charcoal-400 font-medium">
                        Primary Inquiries Email
                      </span>
                      <a
                        href="mailto:sameerkhan.builds@gmail.com"
                        className="text-sm font-semibold text-navy hover:text-accent transition-colors break-all"
                      >
                        sameerkhan.builds@gmail.com
                      </a>
                      <span className="block text-xs text-charcoal-500 mt-1">
                        Direct communication for quotes, scopes, and technical questions.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-surface-border">
                  <span className="text-xs font-semibold text-charcoal-500 uppercase tracking-wider block mb-2">
                    Direct Email Guidance
                  </span>
                  <p className="text-xs text-charcoal-600 leading-relaxed font-normal">
                    Prefer writing an email directly from your own mail application? Feel free to write to us directly at{' '}
                    <a
                      href="mailto:sameerkhan.builds@gmail.com"
                      className="font-medium text-navy underline hover:text-accent"
                    >
                      sameerkhan.builds@gmail.com
                    </a>{' '}
                    with any project briefs, RFP documents, or questions.
                  </p>
                </div>
              </div>

              {/* Social Channels */}
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-surface-border shadow-card">
                <span className="text-xs font-bold font-heading text-navy uppercase tracking-wider block mb-2">
                  Official Channels
                </span>
                <p className="text-xs text-charcoal-600 mb-4 font-normal">
                  Connect with Campus Grid on our verified online platforms:
                </p>
                <SocialLinks />
              </div>

              {/* Helpful Inquiry Tips Card */}
              <div className="bg-surface p-6 sm:p-8 rounded-3xl border border-surface-border">
                <span className="text-xs font-bold font-heading text-navy uppercase tracking-wider block mb-2">
                  Helpful Details to Share
                </span>
                <ul className="space-y-2 text-xs text-charcoal-600">
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>An overview of what your product or service aims to accomplish.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>Target timeframes or critical deadlines for your launch.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent font-bold">•</span>
                    <span>Any existing designs, wireframes, or reference systems.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — WHAT HAPPENS NEXT */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-y border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Next Steps"
            title="What Happens After You Inquire"
            description="Our structured intake process ensures clear communication and pragmatic expectations from the first conversation."
            centered={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {nextSteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <Reveal key={step.step} delay={idx * 70} className="h-full">
                  <div
                    className="bg-surface rounded-3xl border border-surface-border p-6 sm:p-8 flex flex-col justify-between h-full hover:-translate-y-1 hover:border-accent/40 hover:shadow-card transition-all duration-300"
                  >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-white text-navy flex items-center justify-center shadow-subtle border border-surface-border">
                        <StepIcon className="w-6 h-6 text-accent" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold text-accent tracking-wider uppercase bg-accent-light px-2.5 py-1 rounded-full">
                        Step {step.step}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-navy mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — CLOSING CTA */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-navy rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white relative overflow-hidden shadow-card">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-accent-light mb-3">
              Explore Before Discussing
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-heading text-white tracking-tight leading-tight max-w-2xl mx-auto">
              Want to see our work and capabilities first?
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed max-w-xl mx-auto font-normal">
              Review our eight core service practices or explore our functional demonstration case studies to see how we approach real-world digital solutions.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-accent hover:bg-accent-dark text-white text-sm font-semibold transition-all shadow-subtle"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
              <Link
                to="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/20 transition-all"
              >
                <span>View Portfolio Showcase</span>
              </Link>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

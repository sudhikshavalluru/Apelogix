import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { COMPANY_CONTACT } from '../data/navigation.js';
import { VISUAL_ASSETS } from '../data/company.js';
import { PageHero } from '../components/sections/PageHero.jsx';
import { Button } from '../components/common/Button.jsx';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject for your inquiry.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe your governance, audit, or security inquiry.';
  } else if (values.message.trim().length < 15) {
    errors.message =
      'Please provide at least 15 characters so our consultants have enough context.';
  }

  return errors;
}

export function Contact() {
  useDocumentTitle(
    'Contact Us — ApeLogix | Speak With Our Certified Auditors',
    'Contact Apelogix Solutions at admin@apelogix.com or +91-7901026905 / +91-9666765000 for GRC solutions, ISO audits, and cybersecurity consulting.'
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const [values, setValues] = useState({
    name: '',
    email: '',
    subject: initialService ? `Inquiry regarding ${initialService}` : '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [validatedInquiry, setValidatedInquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (validatedInquiry) {
      setValidatedInquiry(null);
    }

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    const fieldErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [fieldName]: fieldErrors[fieldName] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setValidatedInquiry(null);
      return;
    }

    setValidatedInquiry({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setCopied(false);
  };

  const handleReset = () => {
    setValues({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setTouched({});
    setValidatedInquiry(null);
    setCopied(false);
  };

  const buildMailtoHref = (inquiry) => {
    const bodyText = [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      '',
      inquiry.message,
    ].join('\n');

    return `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(
      inquiry.subject
    )}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleCopyInquiry = async () => {
    if (!validatedInquiry) return;

    const formatted = [
      `To: ${COMPANY_CONTACT.email}`,
      `Subject: ${validatedInquiry.subject}`,
      `From: ${validatedInquiry.name} <${validatedInquiry.email}>`,
      '',
      validatedInquiry.message,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        kicker="Contact Us"
        title="Let's Talk About Your"
        highlight="Governance & Security Goals."
        description="Reach out directly to our certified auditors and cybersecurity consultants by phone, email, or the inquiry form below."
        imageSrc={VISUAL_ASSETS.contactHero}
        imageAlt="Modern architectural ApeLogix consultation lounge"
        currentPageLabel="Contact Us"
      />

      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-navy-900 text-white p-8 lg:p-10 border border-navy-800">
                <h2 className="font-display text-2xl font-bold mb-3">
                  Direct Advisory Channels
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  Reach out to our certified auditors directly using the official
                  contact details published by {COMPANY_CONTACT.legalName}.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start gap-4 pb-6 border-b border-navy-800">
                    <div className="w-10 h-10 bg-navy-800 border border-navy-700 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-navy-200" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-navy-300 mb-1">
                        Official Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_CONTACT.email}`}
                        className="font-display text-base font-bold text-white hover:text-navy-200 transition-colors break-all"
                      >
                        {COMPANY_CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 pb-6 border-b border-navy-800">
                    <div className="w-10 h-10 bg-navy-800 border border-navy-700 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-navy-200" aria-hidden="true" />
                    </div>
                    <div className="space-y-2.5">
                      <p className="text-xs font-medium text-navy-300">
                        Phone Numbers
                      </p>
                      {COMPANY_CONTACT.phones.map((phone) => (
                        <div key={phone.href}>
                          <a
                            href={phone.href}
                            className="font-display text-base font-bold text-white hover:text-navy-200 transition-colors tabular-nums block"
                          >
                            {phone.value}
                          </a>
                          <span className="text-xs text-slate-400">
                            {phone.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-navy-800 border border-navy-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-navy-200" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-navy-300 mb-1">
                        Engagement Delivery
                      </p>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {COMPANY_CONTACT.consultationNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-6">
                <p className="text-xs font-semibold text-navy-700 mb-1.5">
                  Before You Share Sensitive Information
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Please avoid including confidential system credentials, audit evidence
                  files, or regulated personal data in initial inquiry messages. Our
                  consultants establish secure exchange channels prior to assessment
                  kickoff.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-slate-200 p-8 lg:p-10">
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">
                Prepare a Consultation Inquiry
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-8">
                Complete the fields below to validate your inquiry and send it directly
                to our team via your email client.
              </p>

              {validatedInquiry && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mb-8 bg-navy-50 border border-navy-200 p-6"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="w-5 h-5 text-navy-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h3 className="font-display text-base font-bold text-navy-900 mb-1">
                        Inquiry Validated — Ready to Send via Email
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed mb-4">
                        Your inquiry details passed validation. Because this website
                        currently runs without a connected backend mail server, your
                        message has <strong>not</strong> been transmitted automatically.
                        Use the button below to open a pre-addressed draft in your email
                        application or copy the formatted message to send to{' '}
                        <span className="font-semibold text-navy-900">
                          {COMPANY_CONTACT.email}
                        </span>
                        .
                      </p>

                      <div className="flex flex-wrap gap-3">
                        <Button
                          href={buildMailtoHref(validatedInquiry)}
                          variant="primary"
                          size="sm"
                        >
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          <span>Open in Email Client</span>
                        </Button>

                        <Button
                          type="button"
                          onClick={handleCopyInquiry}
                          variant="secondary"
                          size="sm"
                        >
                          {copied ? (
                            <>
                              <Check className="w-4 h-4" aria-hidden="true" />
                              <span>Copied to Clipboard</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" aria-hidden="true" />
                              <span>Copy Inquiry Details</span>
                            </>
                          )}
                        </Button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
                        >
                          Clear Form
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-navy-900 mb-2"
                    >
                      Name <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.name}
                      onChange={handleChange}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 text-sm text-navy-900 bg-white border transition-colors focus:outline-none focus:border-navy-600 ${
                        errors.name ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-navy-900 mb-2"
                    >
                      Email <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="name@organization.com"
                      className={`w-full px-4 py-3 text-sm text-navy-900 bg-white border transition-colors focus:outline-none focus:border-navy-600 ${
                        errors.email ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-navy-900 mb-2"
                  >
                    Subject <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={() => handleBlur('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="e.g., ISO/IEC 27001 Readiness Assessment or vCISO Advisory"
                    className={`w-full px-4 py-3 text-sm text-navy-900 bg-white border transition-colors focus:outline-none focus:border-navy-600 ${
                      errors.subject ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-navy-900 mb-2"
                  >
                    Message <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share your compliance goals, target standards, or security advisory needs..."
                    className={`w-full px-4 py-3 text-sm text-navy-900 bg-white border transition-colors focus:outline-none focus:border-navy-600 resize-y ${
                      errors.message ? 'border-red-500 bg-red-50/30' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Button type="submit" variant="primary" size="lg">
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Review &amp; Prepare Inquiry</span>
                  </Button>

                  <p className="text-xs text-slate-500">
                    Direct backend email dispatch requires server integration.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

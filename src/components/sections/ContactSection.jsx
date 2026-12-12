import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import SectionWrapper from '../common/SectionWrapper';
import { PERSONAL_INFO } from '../../data/portfolioData';
import {
  getContactProviderConfig,
  submitContactForm,
  validateContactForm,
} from '../../utils/contactValidation';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '', showMailtoFallback: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const mountedAtRef = useRef(Date.now());
  const lastSubmittedAtRef = useRef(null);
  const providerConfig = getContactProviderConfig();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '', showMailtoFallback: false });
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi S. Sanjay,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors, sanitized } = validateContactForm(formData);

    if (!isValid) {
      setFieldErrors(errors);
      setStatus({
        type: 'error',
        message: 'Please correct the highlighted fields before sending.',
        showMailtoFallback: false,
      });
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '', showMailtoFallback: false });

    try {
      await submitContactForm({
        sanitized,
        honeypot,
        mountedAt: mountedAtRef.current,
        lastSubmittedAt: lastSubmittedAtRef.current,
      });

      lastSubmittedAtRef.current = Date.now();
      setFormData(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Thank you for reaching out! Your message has been sent successfully.',
        showMailtoFallback: false,
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Could not send your message right now.',
        showMailtoFallback: error.code === 'NOT_CONFIGURED',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SectionWrapper
      id="contact"
      eyebrow="Get In Touch"
      title="Let's Connect"
      subtitle="I'm open to opportunities, collaborations, and discussions about software development."
      alternate
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left Direct Contact Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="space-y-4 lg:col-span-5"
        >
          <div className="cinema-card rounded-2xl p-6">
            <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
              Direct Contact Details
            </h3>
            <p className="mt-1.5 text-sm text-[#929292]">
              Reach out directly by email, phone, WhatsApp, or social profiles.
            </p>

            <div className="mt-6 space-y-3.5">
              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#090909]/70 p-3.5 transition hover:border-[#B91C32]/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C32]/35 bg-[#B91C32]/15 text-[#EF3340]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#929292]">Email</p>
                  <p className="truncate text-sm font-medium text-[#F5F5F5]">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href={PERSONAL_INFO.phoneHref}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#090909]/70 p-3.5 transition hover:border-[#B91C32]/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C32]/35 bg-[#B91C32]/15 text-[#EF3340]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#929292]">Phone</p>
                  <p className="text-sm font-medium text-[#F5F5F5]">
                    {PERSONAL_INFO.phoneDisplay}
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={PERSONAL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#090909]/70 p-3.5 transition hover:border-[#B91C32]/60"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C32]/35 bg-[#B91C32]/15 text-[#EF3340]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#929292]">WhatsApp</p>
                  <p className="text-sm font-medium text-[#F5F5F5]">
                    Chat on WhatsApp ({PERSONAL_INFO.phoneDisplay})
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#090909]/70 p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#B91C32]/35 bg-[#B91C32]/15 text-[#EF3340]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#929292]">Location</p>
                  <p className="text-sm font-medium text-[#F5F5F5]">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#090909]/70 px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340]"
              >
                <Github className="h-4 w-4 text-[#EF3340]" />
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#090909]/70 px-4 py-2.5 text-sm font-medium text-[#F5F5F5] transition hover:border-[#B91C32]/60 hover:text-[#EF3340]"
              >
                <Linkedin className="h-4 w-4 text-[#EF3340]" />
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Contact Form Column */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="cinema-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-[#929292]">
                Have a project, internship, or role in mind? Drop a note below.
              </p>
            </div>
            {!providerConfig.configured && (
              <span className="rounded-full border border-[#B91C32]/40 bg-[#B91C32]/15 px-3 py-1 font-mono text-[11px] font-medium text-[#F5F5F5]">
                Email API key pending setup
              </span>
            )}
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Honeypot spam trap (hidden from real users) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-medium text-[#F5F5F5]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={80}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(fieldErrors.name)}
                  className="w-full rounded-xl border border-white/10 bg-[#090909]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#929292] transition focus:border-[#EF3340] focus:outline-none focus:ring-2 focus:ring-[#B91C32]/25"
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs text-[#EF3340]">{fieldErrors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-sm font-medium text-[#F5F5F5]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={120}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                  className="w-full rounded-xl border border-white/10 bg-[#090909]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#929292] transition focus:border-[#EF3340] focus:outline-none focus:ring-2 focus:ring-[#B91C32]/25"
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-[#EF3340]">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-sm font-medium text-[#F5F5F5]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                maxLength={140}
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity / Collaboration"
                aria-invalid={Boolean(fieldErrors.subject)}
                className="w-full rounded-xl border border-white/10 bg-[#090909]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#929292] transition focus:border-[#EF3340] focus:outline-none focus:ring-2 focus:ring-[#B91C32]/25"
              />
              {fieldErrors.subject && (
                <p className="mt-1.5 text-xs text-[#EF3340]">{fieldErrors.subject}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-[#F5F5F5]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                maxLength={2000}
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                aria-invalid={Boolean(fieldErrors.message)}
                className="w-full resize-y rounded-xl border border-white/10 bg-[#090909]/80 px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#929292] transition focus:border-[#EF3340] focus:outline-none focus:ring-2 focus:ring-[#B91C32]/25"
              />
              {fieldErrors.message && (
                <p className="mt-1.5 text-xs text-[#EF3340]">{fieldErrors.message}</p>
              )}
            </div>

            {status.type !== 'idle' && (
              <div
                role="alert"
                className={`rounded-xl border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                    : 'border-[#EF3340]/45 bg-[#B91C32]/15 text-[#F5F5F5]'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF3340]" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {status.showMailtoFallback && (
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#EF3340] underline underline-offset-4 hover:text-[#F5F5F5]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open message in your email app instead
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#EF3340]/35 bg-[#B91C32] px-6 py-3 text-sm font-semibold text-[#F5F5F5] shadow-crimson-soft transition hover:bg-[#9E172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EF3340] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111113] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Send Message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

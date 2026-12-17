import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { emailjsConfig, personalInfo, socialLinks } from '../data/portfolioData';

function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '30%']);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');

    const form = formRef.current;
    const firstName = form?.querySelector('#firstName')?.value?.trim() || '';
    const lastName = form?.querySelector('#lastName')?.value?.trim() || '';
    const email = form?.querySelector('#email')?.value?.trim() || '';
    const message = form?.querySelector('#message')?.value?.trim() || '';

    if (!firstName || !email || !message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    const { serviceId, templateId, publicKey } = emailjsConfig;
    const isConfigured =
      Boolean(serviceId && templateId && publicKey) &&
      serviceId !== 'YOUR_EMAILJS_SERVICE_ID' &&
      templateId !== 'YOUR_EMAILJS_TEMPLATE_ID' &&
      publicKey !== 'YOUR_EMAILJS_PUBLIC_KEY';

    if (!isConfigured) {
      window.open(
        `mailto:${personalInfo.emails.primary}?subject=${encodeURIComponent(
          `Portfolio Contact from ${firstName} ${lastName}`.trim()
        )}&body=${encodeURIComponent(
          `From: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`
        )}`,
        '_blank'
      );
      setStatus('success');
      form.reset();
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    try {
      const emailjs = await import('@emailjs/browser');
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus('success');
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-[#0a0a0a] w-full min-h-screen relative overflow-hidden flex items-end pt-32 border-t border-gray-900"
    >
      {/* Giant parallax background "Contact" text */}
      <motion.div
        style={{ y }}
        className="absolute top-12 left-0 w-full pointer-events-none z-0 overflow-hidden"
      >
        <div
          className="text-[25vw] leading-[0.75] font-black uppercase tracking-tighter select-none scale-y-[1.6] origin-top text-white/5"
          style={{ fontFamily: "'Impact','Arial Black',sans-serif" }}
        >
          Contact
        </div>
      </motion.div>

      {/* Right-aligned red contact card */}
      <div className="w-full flex justify-end relative z-10">
        <div
          data-aos="fade-up"
          className="bg-[#ff2a2a] w-full md:w-[85%] lg:w-[75%] p-8 md:p-16 text-white"
        >
          {/* Card header */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/90">
              Reach Me
            </span>

            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full bg-black/20 border border-white/25 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-[#ff2a2a] transition-colors duration-300"
              >
                DM on Instagram
              </a>
            )}
          </div>

          {/* Contact form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Left column: name and email fields */}
              <div className="flex flex-col gap-8">
                <input
                  id="firstName"
                  name="first_name"
                  type="text"
                  required
                  placeholder="First Name *"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:outline-none focus:border-white transition-colors"
                />
                <input
                  id="lastName"
                  name="last_name"
                  type="text"
                  placeholder="Last Name"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:outline-none focus:border-white transition-colors"
                />
                <input
                  id="email"
                  name="user_email"
                  type="email"
                  required
                  placeholder="Email Address *"
                  className="w-full bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:outline-none focus:border-white transition-colors"
                />
              </div>

              {/* Right column: message textarea */}
              <div className="flex flex-col">
                <textarea
                  id="message"
                  name="message"
                  required
                  placeholder="Your Message *"
                  className="w-full flex-1 bg-transparent border-b border-white/40 pb-3 text-lg text-white placeholder-white focus:outline-none focus:border-white transition-colors resize-none min-h-[120px]"
                />
              </div>
            </div>

            {/* Bottom row: consent, note, urgent email, and submit button */}
            <div className="flex flex-col gap-6 pt-2">
              <label className="flex items-start gap-3 text-sm text-white/90 cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  className="mt-1 w-4 h-4 accent-black rounded cursor-pointer"
                />
                <span>
                  I agree to be contacted regarding this inquiry.
                </span>
              </label>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1 text-xs text-white/85">
                  <p>
                    Your message will be sent directly to my inbox. I typically
                    respond within 24-48 hours.
                  </p>
                  <p>
                    Urgent? Email directly at{' '}
                    <a
                      href={`mailto:${personalInfo.emails.primary}`}
                      className="underline font-bold text-white hover:text-black transition-colors"
                    >
                      {personalInfo.emails.primary}
                    </a>
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className={`group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border font-bold text-sm uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer ${
                    status === 'sending'
                      ? 'bg-white/20 border-white/30 text-white/70 cursor-wait'
                      : status === 'success'
                      ? 'bg-emerald-600 border-emerald-400 text-white'
                      : status === 'error'
                      ? 'bg-red-950 border-red-300/40 text-red-100'
                      : 'bg-transparent border-white text-white hover:bg-white hover:text-[#ff2a2a]'
                  }`}
                >
                  {status === 'sending' && (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      <span>Sending...</span>
                    </>
                  )}
                  {status === 'success' && <span>Sent Successfully ✓</span>}
                  {status === 'error' && <span>Failed — Try Again</span>}
                  {status === 'idle' && (
                    <>
                      <span>Send Message</span>
                      <svg
                        className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h14m-7-7l7 7-7 7"
                        />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Send } from 'lucide-react';
import SpotlightCard from './SpotlightCard';
import Reveal from './Reveal';

const EMAIL_ADDRESS = 'kasunnadeera100@gmail.com';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('IDLE'); // IDLE | SUBMITTING | SUCCESS | ERROR
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: '10c92125-bd10-43f2-baf1-4526f1bea861',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatus('SUCCESS');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('IDLE'), 5000);
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <section id="contact-section" className="relative py-14 sm:py-20 lg:py-24">
      <div id="contact" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <span className="font-mono-meta">// 06 — CONTACT</span>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[var(--text-platinum)] sm:text-3xl">
            Initiate a Conversation
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & One-Click Email Copy (5 cols) */}
          <Reveal delay={0.04} className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[15px] leading-[1.7] text-[var(--text-muted)]">
                Open to Junior, Associate, and Software Engineer opportunities, full-stack
                engineering collaborations, and technical discussions around .NET, Java/Spring Boot,
                and distributed architectures.
              </p>

              {/* One-Click Email Copy Button */}
              <div className="mt-6">
                <span className="font-mono-meta">DIRECT EMAIL</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-2 flex w-full items-center justify-between gap-3 rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-left transition-colors hover:border-[var(--text-titanium)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
                >
                  <span className="text-sm font-medium text-[var(--text-platinum)] truncate">
                    {EMAIL_ADDRESS}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-[5px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-['Geist_Mono'] text-[11px] text-[var(--text-titanium)]">
                    {copied ? (
                      <>
                        <Check size={12} strokeWidth={2} style={{ color: 'var(--signal-emerald)' }} />
                        <span style={{ color: 'var(--signal-emerald)' }}>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} strokeWidth={1.5} />
                        <span>Copy</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              <a
                href="tel:+94741013068"
                className="flex items-center justify-between py-3 text-[13.5px] text-[var(--text-muted)] hover:text-[var(--text-platinum)] no-underline"
              >
                <span className="inline-flex items-center gap-2 font-mono-meta">
                  <Phone size={13} strokeWidth={1.5} />
                  PHONE
                </span>
                <span className="font-medium text-[var(--text-platinum)]">+94 74 101 3068</span>
              </a>
              <div className="flex items-center justify-between py-3 text-[13.5px]">
                <span className="inline-flex items-center gap-2 font-mono-meta">
                  <MapPin size={13} strokeWidth={1.5} />
                  BASE
                </span>
                <span className="font-medium text-[var(--text-platinum)]">Colombo, Sri Lanka</span>
              </div>
            </div>
          </Reveal>

          {/* Right: Contact Form (7 cols) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono-meta mb-2 text-[var(--text-titanium)]"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-platinum)] placeholder:text-[var(--text-steel)] outline-none transition-colors focus:border-[var(--text-titanium)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono-meta mb-2 text-[var(--text-titanium)]"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-platinum)] placeholder:text-[var(--text-steel)] outline-none transition-colors focus:border-[var(--text-titanium)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono-meta mb-2 text-[var(--text-titanium)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Project details or role inquiry..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-y rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-platinum)] placeholder:text-[var(--text-steel)] outline-none transition-colors focus:border-[var(--text-titanium)]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'SUBMITTING'}
                    className="inline-flex items-center gap-2 rounded-[6px] px-5 py-2.5 text-sm font-semibold tracking-[-0.01em] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-fg)',
                    }}
                  >
                    <span>{status === 'SUBMITTING' ? 'Sending...' : 'Send Message'}</span>
                    {status !== 'SUBMITTING' && <Send size={14} strokeWidth={1.75} />}
                  </button>

                  {status === 'SUCCESS' && (
                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--signal-emerald)' }}
                    >
                      Message received. I will respond shortly.
                    </span>
                  )}
                  {status === 'ERROR' && (
                    <span className="text-xs font-medium text-red-400">
                      Unable to send right now. Please email kasunnadeera100@gmail.com directly.
                    </span>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

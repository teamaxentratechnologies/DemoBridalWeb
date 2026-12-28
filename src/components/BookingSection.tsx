import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EVENT_TYPES, SERVICES, STUDIO_CONTACT } from '../data/studioData';
import { MagneticButton } from './MagneticButton';
import { Reveal, SplitHeadline } from './Reveal';

interface BookingSectionProps {
  preselectedService: string;
  preselectedNote: string;
}

interface FormState {
  fullName: string;
  whatsapp: string;
  email: string;
  eventType: string;
  eventDate: string;
  venue: string;
  service: string;
  requirements: string;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  email?: string;
  eventDate?: string;
  venue?: string;
}

export function BookingSection({
  preselectedService,
  preselectedNote,
}: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    whatsapp: '',
    email: '',
    eventType: EVENT_TYPES[0],
    eventDate: '',
    venue: '',
    service: preselectedService || SERVICES[0].name,
    requirements: preselectedNote || '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedNote) {
      setForm((prev) => ({
        ...prev,
        requirements: prev.requirements
          ? prev.requirements.includes(preselectedNote)
            ? prev.requirements
            : `${prev.requirements}\nInterested in: ${preselectedNote}`
          : `Interested in the look: ${preselectedNote}`,
      }));
    }
  }, [preselectedNote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const digits = form.whatsapp.replace(/\D/g, '');
    if (digits.length < 8) {
      next.whatsapp = 'Please enter a valid WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!form.eventDate) {
      next.eventDate = 'Please select your preferred event date.';
    }
    if (!form.venue.trim()) {
      next.venue = 'Please share your city or event venue.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = [
      `Hello ${STUDIO_CONTACT.brandName},`,
      ``,
      `I would like to enquire about availability for an upcoming celebration:`,
      ``,
      `• Full Name: ${form.fullName.trim()}`,
      `• WhatsApp Number: ${form.whatsapp.trim()}`,
      `• Email Address: ${form.email.trim()}`,
      `• Event Type: ${form.eventType}`,
      `• Event Date: ${form.eventDate}`,
      `• Venue / Location: ${form.venue.trim()}`,
      `• Makeup Service: ${form.service}`,
      form.requirements.trim()
        ? `• Additional Requirements: ${form.requirements.trim()}`
        : `• Additional Requirements: None specified`,
      ``,
      `Looking forward to hearing from your concierge team.`,
    ].join('\n');

    const waUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setFormattedMessage(message);
    setSubmittedUrl(waUrl);
    setCopied(false);

    // Non-blocking anchor launch (respects iframe popup constraints cleanly)
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full border-b border-[#1A1816]/22 bg-transparent py-3 text-sm text-[#1A1816] placeholder:text-[#5C544B]/60 transition-colors focus:border-[#8A6A3B] focus:outline-none';
  const labelBase = 'block text-xs font-medium tracking-[0.12em] text-[#5C544B]';

  return (
    <section
      id="booking"
      className="relative bg-[#FAF7F2] py-24 text-[#1A1816] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left: Concierge Introduction */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#B08D57]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8A6A3B]">
                  Reserve Your Date
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Booking &', 'Private Enquiry.']}
              className="font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#1A1816]"
            />

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-[#4C453D]">
                We welcome a limited number of bridal and editorial commissions each season
                to dedicate complete focus to every celebration. Share your event details
                to send a formatted enquiry directly to our WhatsApp concierge.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#1A1816]/12 pt-8 text-sm">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8A6A3B]">
                    Direct WhatsApp Concierge
                  </p>
                  <a
                    href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 font-serif text-2xl text-[#1A1816] transition-colors hover:text-[#8A6A3B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#8A6A3B]" />
                    {STUDIO_CONTACT.displayPhone}
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8A6A3B]">
                    Response Time
                  </p>
                  <p className="mt-1 text-[#4C453D]">
                    Proposals and date availability confirmed within 24 hours.
                  </p>
                </div>

                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8A6A3B]">
                    2026 – 2027 Bridal Calendar
                  </p>
                  <p className="mt-1 text-[#4C453D]">
                    Now accepting domestic &amp; international destination bookings.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#1A1816]/10 bg-[#F3EDE3]/65 p-7 sm:p-10 lg:p-12"
              >
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className={labelBase}>
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Meera Kapoor"
                      className={inputBase}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9B3B2E]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="whatsapp" className={labelBase}>
                      WhatsApp Number *
                    </label>
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      value={form.whatsapp}
                      onChange={handleChange}
                      placeholder="+91 98200 00000"
                      className={inputBase}
                    />
                    {errors.whatsapp && (
                      <p className="mt-1.5 text-xs text-[#9B3B2E]">{errors.whatsapp}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelBase}>
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputBase}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9B3B2E]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="eventType" className={labelBase}>
                      Event Type
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      {EVENT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#FAF7F2]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="eventDate" className={labelBase}>
                      Event Date *
                    </label>
                    <input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={handleChange}
                      className={inputBase}
                    />
                    {errors.eventDate && (
                      <p className="mt-1.5 text-xs text-[#9B3B2E]">{errors.eventDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="venue" className={labelBase}>
                      Venue / Location *
                    </label>
                    <input
                      id="venue"
                      name="venue"
                      type="text"
                      value={form.venue}
                      onChange={handleChange}
                      placeholder="City, Hotel or Venue Name"
                      className={inputBase}
                    />
                    {errors.venue && (
                      <p className="mt-1.5 text-xs text-[#9B3B2E]">{errors.venue}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="service" className={labelBase}>
                      Makeup Service
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.name} className="bg-[#FAF7F2]">
                          {svc.name} — {svc.category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="requirements" className={labelBase}>
                      Additional Requirements
                    </label>
                    <textarea
                      id="requirements"
                      name="requirements"
                      rows={3}
                      value={form.requirements}
                      onChange={handleChange}
                      placeholder="Share number of family members, outfit colors, hair preferences, or trial requests..."
                      className={`${inputBase} resize-none`}
                    />
                  </div>
                </div>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton strength={0.14}>
                    <button
                      type="submit"
                      className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#1A1816] px-8 text-xs font-medium tracking-[0.14em] text-[#FAF7F2] transition-colors duration-300 hover:bg-[#8A6A3B] sm:w-auto"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Enquiry via WhatsApp
                    </button>
                  </MagneticButton>
                  <p className="text-xs text-[#5C544B]">
                    Opens WhatsApp with your formatted booking details.
                  </p>
                </div>

                {/* Post-Submit Confirmation & Copy Fallback */}
                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-8 border border-[#B08D57]/45 bg-[#FAF7F2] p-5 text-sm"
                  >
                    <p className="font-serif text-xl text-[#1A1816]">
                      Your enquiry is ready for WhatsApp.
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C544B]">
                      If WhatsApp did not launch automatically, use the button below or
                      copy your formatted message.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1A1816] px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#FAF7F2] transition-colors hover:bg-[#8A6A3B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Open WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 border border-[#1A1816]/25 px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#1A1816] transition-colors hover:border-[#1A1816]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8A6A3B]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Message
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

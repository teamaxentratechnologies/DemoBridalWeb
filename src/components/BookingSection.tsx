import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BOOKING_CATEGORIES,
  BOOKING_FUNCTIONS,
  STUDIO_CONTACT,
} from '../data/studioData';
import { MagneticButton } from './MagneticButton';
import { Reveal, SplitHeadline } from './Reveal';

interface BookingSectionProps {
  preselectedCategory: string;
  preselectedFunction: string;
  preselectedNote: string;
}

interface FormState {
  brideName: string;
  contactNumber: string;
  weddingDate: string;
  weddingLocation: string;
  bridalCategory: string;
  weddingFunction: string;
  requirements: string;
}

interface FormErrors {
  brideName?: string;
  contactNumber?: string;
  weddingDate?: string;
  weddingLocation?: string;
}

export function BookingSection({
  preselectedCategory,
  preselectedFunction,
  preselectedNote,
}: BookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    brideName: '',
    contactNumber: '',
    weddingDate: '',
    weddingLocation: '',
    bridalCategory: BOOKING_CATEGORIES[0],
    weddingFunction: BOOKING_FUNCTIONS[0],
    requirements: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!preselectedCategory) return;
    const match = BOOKING_CATEGORIES.find((cat) =>
      cat.toLowerCase().includes(preselectedCategory.toLowerCase().split(' ')[0])
    );
    if (match) {
      setForm((prev) => ({ ...prev, bridalCategory: match }));
    }
  }, [preselectedCategory]);

  useEffect(() => {
    if (!preselectedFunction) return;
    const match = BOOKING_FUNCTIONS.find((fn) =>
      fn.toLowerCase().includes(preselectedFunction.toLowerCase())
    );
    if (match) {
      setForm((prev) => ({ ...prev, weddingFunction: match }));
    }
  }, [preselectedFunction]);

  useEffect(() => {
    if (!preselectedNote) return;
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.includes(preselectedNote)
        ? prev.requirements
        : prev.requirements
          ? `${prev.requirements}\nInterested in: ${preselectedNote}`
          : `Interested in: ${preselectedNote}`,
    }));
  }, [preselectedNote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.brideName.trim()) {
      next.brideName = "Please enter the bride's name.";
    }
    const digits = form.contactNumber.replace(/\D/g, '');
    if (digits.length < 8) {
      next.contactNumber = 'Please enter a valid contact / WhatsApp number.';
    }
    if (!form.weddingDate) {
      next.weddingDate = 'Please select your wedding date.';
    }
    if (!form.weddingLocation.trim()) {
      next.weddingLocation = 'Please share your wedding city or venue.';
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
      `Namaste ${STUDIO_CONTACT.brandName},`,
      ``,
      `I would like to enquire about bridal makeup availability:`,
      ``,
      `• Bride's Name: ${form.brideName.trim()}`,
      `• Contact Number: ${form.contactNumber.trim()}`,
      `• Wedding Date: ${form.weddingDate}`,
      `• Wedding Location: ${form.weddingLocation.trim()}`,
      `• Bridal Makeup Category: ${form.bridalCategory}`,
      `• Wedding Function: ${form.weddingFunction}`,
      form.requirements.trim()
        ? `• Additional Requirements: ${form.requirements.trim()}`
        : `• Additional Requirements: None specified`,
      ``,
      `Warm regards,`,
      `${form.brideName.trim()}`,
    ].join('\n');

    const waUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    setFormattedMessage(message);
    setSubmittedUrl(waUrl);
    setCopied(false);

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
    'w-full border-b border-[#231712]/22 bg-transparent py-3 text-sm text-[#231712] placeholder:text-[#5C483E]/60 transition-colors focus:border-[#4A141E] focus:outline-none';
  const labelBase = 'block text-xs font-medium tracking-[0.12em] text-[#5C483E]';

  return (
    <section
      id="booking"
      className="relative bg-[#EFE0DA]/65 py-24 text-[#231712] sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-[#8C682F]" aria-hidden="true" />
                <p className="text-xs font-medium tracking-[0.2em] text-[#8C682F]">
                  Reserve Your Muhurat
                </p>
              </div>
            </Reveal>

            <SplitHeadline
              lines={['Bridal Booking &', 'WhatsApp Enquiry.']}
              className="font-serif text-[clamp(2.4rem,4.5vw,3.9rem)] font-normal leading-[1.06] text-[#231712]"
            />

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-[#4A3830]">
                We reserve a limited number of brides per auspicious muhurat date to
                guarantee calm, personal attention. Share your wedding details to open a
                formatted enquiry directly on WhatsApp.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#231712]/12 pt-8 text-sm">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8C682F]">
                    Direct WhatsApp Desk
                  </p>
                  <a
                    href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-2 font-serif text-2xl text-[#4A141E] transition-colors hover:text-[#231712]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#8C682F]" />
                    {STUDIO_CONTACT.displayPhone}
                  </a>
                </div>

                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8C682F]">
                    2026 – 2027 Wedding Season
                  </p>
                  <p className="mt-1 text-[#4A3830]">
                    Accepting bookings across Mumbai, Pune, Udaipur, Jaipur, Delhi,
                    Ahmedabad, Chandigarh, Kolkata, Chennai &amp; Dubai.
                  </p>
                </div>

                <div>
                  <p className="text-xs tracking-[0.14em] text-[#8C682F]">
                    Concierge Response
                  </p>
                  <p className="mt-1 text-[#4A3830]">
                    Availability confirmation and customized proposals shared within 24
                    hours.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#231712]/12 bg-[#FBF7F0] p-7 sm:p-10 lg:p-12"
              >
                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="brideName" className={labelBase}>
                      Bride&apos;s Name *
                    </label>
                    <input
                      id="brideName"
                      name="brideName"
                      type="text"
                      value={form.brideName}
                      onChange={handleChange}
                      placeholder="e.g. Sayali Joshi"
                      className={inputBase}
                    />
                    {errors.brideName && (
                      <p className="mt-1.5 text-xs text-[#8E2326]">{errors.brideName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contactNumber" className={labelBase}>
                      Contact Number *
                    </label>
                    <input
                      id="contactNumber"
                      name="contactNumber"
                      type="tel"
                      value={form.contactNumber}
                      onChange={handleChange}
                      placeholder="+91 98200 00000"
                      className={inputBase}
                    />
                    {errors.contactNumber && (
                      <p className="mt-1.5 text-xs text-[#8E2326]">
                        {errors.contactNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="weddingDate" className={labelBase}>
                      Wedding Date *
                    </label>
                    <input
                      id="weddingDate"
                      name="weddingDate"
                      type="date"
                      value={form.weddingDate}
                      onChange={handleChange}
                      className={inputBase}
                    />
                    {errors.weddingDate && (
                      <p className="mt-1.5 text-xs text-[#8E2326]">{errors.weddingDate}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="weddingLocation" className={labelBase}>
                      Wedding Location *
                    </label>
                    <input
                      id="weddingLocation"
                      name="weddingLocation"
                      type="text"
                      value={form.weddingLocation}
                      onChange={handleChange}
                      placeholder="City, Palace or Venue"
                      className={inputBase}
                    />
                    {errors.weddingLocation && (
                      <p className="mt-1.5 text-xs text-[#8E2326]">
                        {errors.weddingLocation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="bridalCategory" className={labelBase}>
                      Bridal Makeup Category
                    </label>
                    <select
                      id="bridalCategory"
                      name="bridalCategory"
                      value={form.bridalCategory}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      {BOOKING_CATEGORIES.map((category) => (
                        <option key={category} value={category} className="bg-[#FBF7F0]">
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="weddingFunction" className={labelBase}>
                      Wedding Function
                    </label>
                    <select
                      id="weddingFunction"
                      name="weddingFunction"
                      value={form.weddingFunction}
                      onChange={handleChange}
                      className={`${inputBase} cursor-pointer`}
                    >
                      {BOOKING_FUNCTIONS.map((fn) => (
                        <option key={fn} value={fn} className="bg-[#FBF7F0]">
                          {fn}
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
                      placeholder="Outfit color, regional draping (Nauvari / Kanjeevaram / Panetar), trial request, or family members requiring makeup..."
                      className={`${inputBase} resize-none`}
                    />
                  </div>
                </div>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton strength={0.14}>
                    <button
                      type="submit"
                      className="inline-flex h-12 w-full items-center justify-center gap-2.5 bg-[#4A141E] px-8 text-xs font-medium tracking-[0.14em] text-[#FBF7F0] transition-colors duration-300 hover:bg-[#330D14] sm:w-auto"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Book via WhatsApp
                    </button>
                  </MagneticButton>
                  <p className="text-xs text-[#5C483E]">
                    Formats your bridal enquiry cleanly for WhatsApp.
                  </p>
                </div>

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-8 border border-[#C8A464]/55 bg-[#F5EFE4] p-5 text-sm"
                  >
                    <p className="font-serif text-xl text-[#4A141E]">
                      Your bridal enquiry is ready for WhatsApp.
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C483E]">
                      Use the button below if WhatsApp did not open automatically, or copy
                      the formatted message.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#4A141E] px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#FBF7F0] transition-colors hover:bg-[#330D14]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Open WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 border border-[#231712]/25 px-4 py-2 text-xs font-medium tracking-[0.1em] text-[#231712] transition-colors hover:border-[#4A141E]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#8C682F]" />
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

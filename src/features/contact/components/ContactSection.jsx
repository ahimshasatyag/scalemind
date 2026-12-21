import { useRef, useState } from 'react';
import { toast } from '@/components/ui';
import { submitContactInquiry } from '../api/submitInquiry';
import { MorphSubmitButton } from './MorphSubmitButton';

// TODO: Ganti nomor telepon dan email di bawah dengan kontak resmi bisnis Anda.
const CONTACT_DETAILS = {
  phoneLabel: '[+62 8xx-xxxx-xxxx]',
  emailLabel: '[email@scalemind.id]',
};

const SERVICE_OPTIONS = [
  'Website',
  'Mobile',
  'Desain',
  'Website & Mobile',
];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  service: '',
  message: '',
  agreed: false,
};

function validateForm(values) {
  const nextErrors = {};
  if (!values.firstName.trim()) {
    nextErrors.firstName = 'Nama depan wajib diisi.';
  }
  if (!values.email.trim()) {
    nextErrors.email = 'Alamat email wajib diisi.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    nextErrors.email = 'Format email belum valid.';
  }
  if (!values.service) {
    nextErrors.service = 'Pilih layanan yang dibutuhkan.';
  }
  if (!values.message.trim()) {
    nextErrors.message = 'Ceritakan singkat kebutuhan proyek Anda.';
  }
  if (!values.agreed) {
    nextErrors.agreed = 'Centang persetujuan tindak lanjut terlebih dahulu.';
  }
  return nextErrors;
}

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const errorSummaryRef = useRef(null);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (submitState === 'success') {
      setSubmitState('idle');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 1) {
        window.requestAnimationFrame(() => {
          errorSummaryRef.current?.focus();
        });
      }
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitState('submitting');

    try {
      const senderName = [form.firstName.trim(), form.lastName.trim()]
        .filter(Boolean)
        .join(' ');
      await submitContactInquiry(form);
      setForm(INITIAL_FORM);
      setSubmitState('success');
      toast.add({
        type: 'success',
        title: 'Permintaan Terkirim',
        description: `Terima kasih ${senderName}. Kami akan menghubungi tim untuk menindaklanjuti diskusi mengenai jasa Anda.`,
      });
    } catch {
      setSubmitState('idle');
      setSubmitError('Gagal mengirim permintaan. Silakan coba beberapa saat lagi.');
    }
  };

  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const errorEntries = Object.entries(errors);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-30 scroll-mt-24 overflow-x-clip bg-bg py-20 text-fg sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial contact details (Phone & Email only, no Location) */}
          <div className="lg:col-span-6 lg:pt-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              We can help
            </p>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-fg sm:text-5xl"
            >
              Diskusikan proyek Anda
              <span className="block">bersama tim kami.</span>
            </h2>

            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
              Ceritakan target produk, lini masa, atau kebutuhan desain dan
              pengembangan Anda. Kami merespons dengan langkah tindak lanjut yang
              jelas.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-fg-muted">Phone / WhatsApp</p>
                <p className="mt-1.5 font-display text-base font-bold text-fg sm:text-lg">
                  {CONTACT_DETAILS.phoneLabel}
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-fg-muted">Email</p>
                <p className="mt-1.5 font-display text-base font-bold text-fg sm:text-lg">
                  {CONTACT_DETAILS.emailLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right liquid-glass inquiry form card matching reference structure */}
          <div className="lg:col-span-6">
            <div className="liquid-glass rounded-3xl border p-6 sm:p-8">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-fg">
                Mulai Proyek
              </h3>
              <p className="mt-1 text-xs text-fg-muted sm:text-sm">
                Lengkapi detail singkat di bawah untuk memulai diskusi.
              </p>

              {/* Multi-error accessible summary */}
              {errorEntries.length > 1 ? (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="mt-5 rounded-2xl border border-danger/60 bg-danger/10 p-4 text-xs text-fg"
                >
                  <p className="font-semibold text-danger">
                    Mohon periksa kolom berikut sebelum mengirim:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-danger">
                    {errorEntries.map(([field, msg]) => (
                      <li key={field}>
                        <a
                          href={`#contact-${field}`}
                          className="underline hover:opacity-80"
                        >
                          {msg}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-firstName"
                      className="block text-xs font-semibold text-fg"
                    >
                      Nama Depan
                    </label>
                    <input
                      id="contact-firstName"
                      type="text"
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={(event) =>
                        handleFieldChange('firstName', event.target.value)
                      }
                      placeholder="Nama depan"
                      aria-invalid={Boolean(errors.firstName)}
                      className={`mt-1.5 min-h-11 w-full rounded-xl border bg-bg/70 px-3.5 text-sm text-fg placeholder:text-fg-muted/70 ${
                        errors.firstName ? 'border-danger' : 'border-border'
                      }`}
                    />
                    {errors.firstName ? (
                      <p className="mt-1 text-xs font-medium text-danger">
                        {errors.firstName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-lastName"
                      className="block text-xs font-semibold text-fg"
                    >
                      Nama Belakang (Opsional)
                    </label>
                    <input
                      id="contact-lastName"
                      type="text"
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={(event) =>
                        handleFieldChange('lastName', event.target.value)
                      }
                      placeholder="Nama belakang"
                      className="mt-1.5 min-h-11 w-full rounded-xl border border-border bg-bg/70 px-3.5 text-sm text-fg placeholder:text-fg-muted/70"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-fg"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      handleFieldChange('email', event.target.value)
                    }
                    placeholder="email@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-bg/70 px-3.5 text-sm text-fg placeholder:text-fg-muted/70 ${
                      errors.email ? 'border-danger' : 'border-border'
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs font-medium text-danger">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-fg"
                  >
                    Pilih Layanan
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(event) =>
                      handleFieldChange('service', event.target.value)
                    }
                    aria-invalid={Boolean(errors.service)}
                    className={`mt-1.5 min-h-11 w-full rounded-xl border bg-bg/70 px-3.5 text-sm text-fg ${
                      errors.service ? 'border-danger' : 'border-border'
                    }`}
                  >
                    <option value="">Pilih jenis layanan...</option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p className="mt-1 text-xs font-medium text-danger">
                      {errors.service}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-fg"
                  >
                    Detail Proyek
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(event) =>
                      handleFieldChange('message', event.target.value)
                    }
                    placeholder="Ceritakan target, fitur utama, atau estimasi waktu proyek Anda..."
                    aria-invalid={Boolean(errors.message)}
                    className={`mt-1.5 w-full rounded-xl border bg-bg/70 p-3.5 text-sm text-fg placeholder:text-fg-muted/70 ${
                      errors.message ? 'border-danger' : 'border-border'
                    }`}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs font-medium text-danger">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-agreed"
                    className="flex min-h-11 items-center gap-3 text-xs text-fg-muted sm:text-sm"
                  >
                    <input
                      id="contact-agreed"
                      type="checkbox"
                      checked={form.agreed}
                      onChange={(event) =>
                        handleFieldChange('agreed', event.target.checked)
                      }
                      className="size-4.5 shrink-0 rounded border-border accent-accent"
                    />
                    <span>
                      Saya menyetujui data ini digunakan untuk menindaklanjuti
                      permintaan proyek.
                    </span>
                  </label>
                  {errors.agreed ? (
                    <p className="mt-1 text-xs font-medium text-danger">
                      {errors.agreed}
                    </p>
                  ) : null}
                </div>

                {submitError ? (
                  <p role="alert" className="text-xs font-semibold text-danger">
                    {submitError}
                  </p>
                ) : null}

                <div className="pt-2">
                  <MorphSubmitButton
                    state={submitState}
                    idleLabel="Kirim Permintaan"
                    successLabel="Permintaan Terkirim"
                  />
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Final Back-to-top button at the very bottom of the page */}
        <div className="mt-14 flex justify-end">
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Kembali ke atas"
            className="liquid-glass inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border text-fg transition-colors hover:border-secondary/60 active:scale-95"
          >
            <svg
              viewBox="0 0 18 18"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path
                d="M9 14V4M4.5 8.5L9 4l4.5 4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

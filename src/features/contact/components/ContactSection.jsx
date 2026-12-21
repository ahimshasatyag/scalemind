import { useRef, useState } from 'react';
import { toast } from '@/components/ui';
import { useLanguage } from '@/i18n';
import { submitContactInquiry } from '../api/submitInquiry';
import { MorphSubmitButton } from './MorphSubmitButton';

// TODO: Ganti nomor telepon dan email di bawah dengan kontak resmi bisnis Anda.
const CONTACT_DETAILS = {
  phoneLabel: '[+62 8xx-xxxx-xxxx]',
  emailLabel: '[email@scalemind.id]',
};

const SERVICE_OPTIONS = [
  { value: 'Website', id: 'Website', en: 'Website' },
  { value: 'Mobile', id: 'Mobile', en: 'Mobile' },
  { value: 'Desain', id: 'Desain', en: 'Design' },
  { value: 'Website & Mobile', id: 'Website & Mobile', en: 'Website & Mobile' },
];

const INITIAL_FORM = {
  firstName: '',
  lastName: '',
  email: '',
  service: '',
  message: '',
  agreed: false,
};

function validateForm(values, pick) {
  const nextErrors = {};
  if (!values.firstName.trim()) {
    nextErrors.firstName = pick('Nama depan wajib diisi.', 'First name is required.');
  }
  if (!values.email.trim()) {
    nextErrors.email = pick('Alamat email wajib diisi.', 'Email address is required.');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    nextErrors.email = pick('Format email belum valid.', 'Please enter a valid email address.');
  }
  if (!values.service) {
    nextErrors.service = pick('Pilih layanan yang dibutuhkan.', 'Please select a service.');
  }
  if (!values.message.trim()) {
    nextErrors.message = pick(
      'Ceritakan singkat kebutuhan proyek Anda.',
      'Please tell us briefly about your project needs.'
    );
  }
  if (!values.agreed) {
    nextErrors.agreed = pick(
      'Centang persetujuan tindak lanjut terlebih dahulu.',
      'Please agree to be contacted regarding your inquiry.'
    );
  }
  return nextErrors;
}

export function ContactSection() {
  const { pick, localize } = useLanguage();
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
    const nextErrors = validateForm(form, pick);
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
        title: pick('Permintaan Terkirim', 'Inquiry Sent'),
        description: pick(
          `Terima kasih ${senderName}. Kami akan menghubungi tim untuk menindaklanjuti diskusi mengenai jasa Anda.`,
          `Thank you ${senderName}. Our team will follow up shortly to discuss your project.`
        ),
      });
    } catch {
      setSubmitState('idle');
      setSubmitError(
        pick(
          'Gagal mengirim permintaan. Silakan coba beberapa saat lagi.',
          'Failed to send inquiry. Please try again shortly.'
        )
      );
    }
  };

  const errorEntries = Object.entries(errors);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-20 scroll-mt-24 overflow-x-clip bg-bg py-20 text-fg sm:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial contact details (Phone & Email only, no Location) */}
          <div className="lg:col-span-6 lg:pt-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
              {pick('Kami siap membantu', 'We can help')}
            </p>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-fg sm:text-5xl"
            >
              {pick('Diskusikan proyek Anda', 'Discuss your project')}
              <span className="block">
                {pick('bersama tim kami.', 'with our team.')}
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-pretty text-sm leading-relaxed text-fg-muted sm:text-base">
              {pick(
                'Ceritakan target produk, lini masa, atau kebutuhan desain dan pengembangan Anda. Kami merespons dengan langkah tindak lanjut yang jelas.',
                'Share your product goals, timeline, or design and engineering needs. We respond with a clear, actionable next step.'
              )}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-fg-muted">
                  {pick('Telepon / WhatsApp', 'Phone / WhatsApp')}
                </p>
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
                {pick('Mulai Proyek', 'Start a Project')}
              </h3>
              <p className="mt-1 text-xs text-fg-muted sm:text-sm">
                {pick(
                  'Lengkapi detail singkat di bawah untuk memulai diskusi.',
                  'Fill in a few quick details below to kick off the conversation.'
                )}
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
                    {pick(
                      'Mohon periksa kolom berikut sebelum mengirim:',
                      'Please review the following fields before submitting:'
                    )}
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
                      {pick('Nama Depan', 'First Name')}
                    </label>
                    <input
                      id="contact-firstName"
                      type="text"
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={(event) =>
                        handleFieldChange('firstName', event.target.value)
                      }
                      placeholder={pick('Nama depan', 'First name')}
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
                      {pick('Nama Belakang (Opsional)', 'Last Name (Optional)')}
                    </label>
                    <input
                      id="contact-lastName"
                      type="text"
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={(event) =>
                        handleFieldChange('lastName', event.target.value)
                      }
                      placeholder={pick('Nama belakang', 'Last name')}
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
                    {pick('Pilih Layanan', 'Select Service')}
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
                    <option value="">
                      {pick('Pilih jenis layanan...', 'Choose a service...')}
                    </option>
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {localize(option)}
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
                    {pick('Detail Proyek', 'Project Details')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(event) =>
                      handleFieldChange('message', event.target.value)
                    }
                    placeholder={pick(
                      'Ceritakan target, fitur utama, atau estimasi waktu proyek Anda...',
                      'Tell us about your goals, key features, or target timeline...'
                    )}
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
                      {pick(
                        'Saya menyetujui data ini digunakan untuk menindaklanjuti permintaan proyek.',
                        'I agree that these details may be used to follow up on my project inquiry.'
                      )}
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
                    idleLabel={pick('Kirim Permintaan', 'Send Inquiry')}
                    successLabel={pick('Permintaan Terkirim', 'Inquiry Sent')}
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

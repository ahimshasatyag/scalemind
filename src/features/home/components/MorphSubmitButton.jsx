export function MorphSubmitButton({
  state = 'idle',
  idleLabel = 'Kirim Permintaan',
  successLabel = 'Permintaan Terkirim',
}) {
  const isSubmitting = state === 'submitting';
  const isSuccess = state === 'success';

  return (
    <div className="flex w-full justify-center">
      <button
        type="submit"
        disabled={isSubmitting || isSuccess}
        aria-busy={isSubmitting}
        className={`relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isSubmitting
            ? 'w-12 bg-accent text-accent-fg shadow-[0_10px_28px_rgba(4,33,207,0.42)]'
            : isSuccess
              ? 'w-full bg-tertiary text-light shadow-[0_12px_30px_rgba(16,3,130,0.42)]'
              : 'w-full bg-accent text-accent-fg shadow-[0_12px_30px_rgba(4,33,207,0.36)] hover:bg-accent-hover active:scale-[0.98]'
        }`}
      >
        {/* Idle state text */}
        <span
          className={`whitespace-nowrap text-sm transition-all duration-300 motion-reduce:transition-none ${
            state === 'idle'
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none absolute -translate-y-3 scale-90 opacity-0'
          }`}
        >
          {idleLabel}
        </span>

        {/* Submitting morphed circular spinner */}
        <span
          aria-hidden={!isSubmitting}
          className={`inline-flex items-center justify-center transition-all duration-300 motion-reduce:transition-none ${
            isSubmitting
              ? 'scale-100 opacity-100'
              : 'pointer-events-none absolute scale-50 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5 animate-spin motion-reduce:animate-none"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="2.6"
            />
            <path
              d="M21 12a9 9 0 0 0-9-9"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="sr-only">Mengirim permintaan...</span>
        </span>

        {/* Success morphed confirmation pill */}
        <span
          aria-hidden={!isSuccess}
          className={`inline-flex items-center gap-2 whitespace-nowrap text-sm transition-all duration-300 motion-reduce:transition-none ${
            isSuccess
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none absolute translate-y-3 scale-90 opacity-0'
          }`}
        >
          <svg
            viewBox="0 0 20 20"
            className="size-5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.5 10.5l3.5 3.5 7.5-8" />
          </svg>
          <span>{successLabel}</span>
        </span>
      </button>
    </div>
  );
}

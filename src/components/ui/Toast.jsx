import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button } from './Button';
import { ToastContext, toast, useToastManager } from './toastManager';

function cx(...classes) {
  return classes.filter(Boolean).join(' ');
}

function ToastProvider({ children, toastManager = toast }) {
  return (
    <ToastContext.Provider value={toastManager}>
      {children}
    </ToastContext.Provider>
  );
}

function ToastPortal({ children }) {
  if (typeof document === 'undefined') return null;
  return createPortal(
    <div data-slot="toast-portal">{children}</div>,
    document.body
  );
}

function ToastViewport({ className, children, ...props }) {
  return (
    <div
      data-slot="toast-viewport"
      role="region"
      aria-label="Notifikasi"
      className={cx(
        'pointer-events-none fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-5 sm:bottom-5 sm:left-auto sm:mx-0 sm:w-full',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function Toast({
  className,
  toastItem,
  index,
  expanded,
  progressBar,
  paused,
  children,
  ...props
}) {
  const isFront = index === 0;
  const stackedScale = Math.max(0.88, 1 - index * 0.05);
  const stackedOffset = index * 10;

  return (
    <div
      data-slot="toast"
      data-type={toastItem.type}
      data-expanded={expanded ? 'true' : 'false'}
      role={toastItem.type === 'error' ? 'alert' : 'status'}
      aria-live={toastItem.type === 'error' ? 'assertive' : 'polite'}
      style={
        expanded
          ? undefined
          : {
              transform: `translate3d(0, -${stackedOffset}px, 0) scale(${stackedScale})`,
              zIndex: 1000 - index,
              opacity: index > 2 ? 0 : 1 - index * 0.14,
            }
      }
      className={cx(
        'liquid-glass group/toast pointer-events-auto relative w-full origin-bottom overflow-hidden rounded-2xl border text-fg transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
        !expanded && !isFront && 'absolute right-0 bottom-0',
        toastItem.type === 'error' && 'border-danger/60',
        toastItem.type === 'success' && 'border-secondary/60',
        className
      )}
      {...props}
    >
      {children}

      {progressBar && toastItem.timeout > 0 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 bg-border/60"
        >
          <div
            key={`${toastItem.id}-${toastItem.createdAt}`}
            style={{
              animationName: 'toast-progress-shrink',
              animationDuration: `${toastItem.timeout}ms`,
              animationTimingFunction: 'linear',
              animationFillMode: 'forwards',
              animationPlayState: paused ? 'paused' : 'running',
            }}
            className={cx(
              'h-full w-full origin-left motion-reduce:hidden',
              toastItem.type === 'error' ? 'bg-danger' : 'bg-accent'
            )}
          />
        </div>
      ) : null}
    </div>
  );
}

function ToastContent({ className, ...props }) {
  return (
    <div
      data-slot="toast-content"
      className={cx('flex items-center gap-3 p-4', className)}
      {...props}
    />
  );
}

function ToastTitle({ className, children, ...props }) {
  if (!children) return null;
  return (
    <p
      data-slot="toast-title"
      className={cx('text-sm font-semibold text-fg', className)}
      {...props}
    >
      {children}
    </p>
  );
}

function ToastDescription({ className, children, ...props }) {
  if (!children) return null;
  return (
    <p
      data-slot="toast-description"
      className={cx('text-xs leading-relaxed text-fg-muted sm:text-sm', className)}
      {...props}
    >
      {children}
    </p>
  );
}

function ToastAction({ actionProps, className }) {
  if (!actionProps) return null;
  const { children, className: actionClassName, ...rest } = actionProps;
  return (
    <Button
      variant="outline"
      size="sm"
      data-slot="toast-action"
      className={cx('min-h-9 shrink-0 rounded-lg px-3 text-xs', className, actionClassName)}
      {...rest}
    >
      {children}
    </Button>
  );
}

function ToastClose({ onClose, className, children }) {
  return (
    <button
      type="button"
      data-slot="toast-close"
      aria-label="Tutup notifikasi"
      onClick={onClose}
      className={cx(
        'inline-flex min-h-9 min-w-9 shrink-0 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-bg/60 hover:text-fg active:scale-95',
        className
      )}
    >
      {children ?? (
        <svg
          viewBox="0 0 18 18"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" />
        </svg>
      )}
    </button>
  );
}

function ToastIcon({ type }) {
  if (type === 'success') {
    return (
      <span
        data-slot="toast-icon"
        className="shrink-0 text-accent-text"
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M6.8 10.2l2.1 2.1 4.3-4.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  if (type === 'error') {
    return (
      <span
        data-slot="toast-icon"
        className="shrink-0 text-danger"
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M7.3 7.3l5.4 5.4M12.7 7.3l-5.4 5.4" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (type === 'warning') {
    return (
      <span
        data-slot="toast-icon"
        className="shrink-0 text-fg"
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 3.2L17.5 16.5H2.5L10 3.2z" strokeLinejoin="round" />
          <path d="M10 8v3.5M10 14.2h.01" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (type === 'info') {
    return (
      <span
        data-slot="toast-icon"
        className="shrink-0 text-accent-text"
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="10" cy="10" r="7.5" />
          <path d="M10 9v4.5M10 6.5h.01" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  if (type === 'loading') {
    return (
      <span
        data-slot="toast-icon"
        className="shrink-0 text-accent-text"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 20 20"
          className="size-5 animate-spin motion-reduce:animate-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <circle cx="10" cy="10" r="7.5" strokeOpacity="0.25" />
          <path d="M17.5 10A7.5 7.5 0 0 0 10 2.5" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  return null;
}

function ToastList({ progressBar }) {
  const { toasts, close, pauseAll, resumeAll } = useToastManager();
  const [expanded, setExpanded] = useState(false);

  if (toasts.length === 0) return null;

  const handleEnter = () => {
    setExpanded(true);
    pauseAll();
  };

  const handleLeave = () => {
    setExpanded(false);
    resumeAll();
  };

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={cx(
        'relative flex flex-col-reverse',
        expanded ? 'gap-2.5' : 'gap-0'
      )}
    >
      {toasts.map((toastItem, index) => (
        <Toast
          key={toastItem.id}
          toastItem={toastItem}
          index={index}
          expanded={expanded}
          progressBar={progressBar}
          paused={expanded}
        >
          <ToastContent>
            <ToastIcon type={toastItem.type} />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <ToastTitle>{toastItem.title}</ToastTitle>
              <ToastDescription>{toastItem.description}</ToastDescription>
              {toastItem.actionProps ? (
                <div className="mt-2">
                  <ToastAction actionProps={toastItem.actionProps} />
                </div>
              ) : null}
            </div>
            <ToastClose onClose={() => close(toastItem.id)} />
          </ToastContent>
        </Toast>
      ))}
    </div>
  );
}

export function Toaster({
  children,
  toastManager = toast,
  progressBar = true,
}) {
  return (
    <ToastProvider toastManager={toastManager}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList progressBar={progressBar} />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
};

const STORAGE_KEY = 'scalemind-theme';
const FALLBACK_DURATION_MS = 380;

let fallbackTimerId = null;

export function getTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return 'dark';
}

export function applyTheme(theme) {
  if (typeof document === 'undefined') return;
  const resolved = theme === 'light' ? 'light' : 'dark';
  const root = document.documentElement;
  root.classList.toggle('dark', resolved === 'dark');
  root.dataset.theme = resolved;
  window.localStorage.setItem(STORAGE_KEY, resolved);
}

export function initTheme() {
  const theme = getTheme();
  applyTheme(theme);
  return theme;
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  return next;
}

function getRevealOrigin(event, triggerEl) {
  if (triggerEl && typeof triggerEl.getBoundingClientRect === 'function') {
    const rect = triggerEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }

  if (
    event &&
    typeof event.clientX === 'number' &&
    typeof event.clientY === 'number' &&
    (event.clientX !== 0 || event.clientY !== 0)
  ) {
    return { x: event.clientX, y: event.clientY };
  }

  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };
}

export function toggleThemeSmooth({ event, triggerEl, onApply } = {}) {
  const next = getTheme() === 'dark' ? 'light' : 'dark';

  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return next;
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const commit = () => {
    applyTheme(next);
    if (typeof onApply === 'function') {
      onApply(next);
    }
  };

  if (prefersReducedMotion) {
    commit();
    return next;
  }

  if (typeof document.startViewTransition === 'function') {
    const { x, y } = getRevealOrigin(event, triggerEl);
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(commit);

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 480,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {
        // Ignore aborted view transitions on rapid toggles
      });

    return next;
  }

  const root = document.documentElement;
  root.classList.add('theme-transitioning');
  commit();

  if (fallbackTimerId !== null) {
    window.clearTimeout(fallbackTimerId);
  }
  fallbackTimerId = window.setTimeout(() => {
    root.classList.remove('theme-transitioning');
    fallbackTimerId = null;
  }, FALLBACK_DURATION_MS);

  return next;
}

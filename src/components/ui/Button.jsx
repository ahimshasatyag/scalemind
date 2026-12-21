const VARIANT_CLASSES = {
  primary:
    'bg-primary text-light shadow-sm hover:opacity-90 dark:bg-light dark:text-primary',
  accent:
    'bg-accent text-accent-fg shadow-[0_8px_22px_rgba(4,33,207,0.3)] hover:bg-accent-hover',
  outline:
    'border border-border bg-surface/90 text-fg hover:bg-surface-elevated',
  ghost: 'text-fg-muted hover:bg-surface/80 hover:text-fg',
};

const SIZE_CLASSES = {
  sm: 'min-h-11 px-3.5 text-xs',
  md: 'min-h-11 px-4 text-sm',
};

export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Component = as;
  const classes = [
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50',
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (Component === 'button') {
    return (
      <button type="button" className={classes} {...props}>
        {children}
      </button>
    );
  }

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
}

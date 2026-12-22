import { useEffect, useId, useRef, useState } from 'react';

export function Select({
  id,
  value = '',
  options = [],
  placeholder = 'Select an option...',
  invalid = false,
  ariaLabelledBy,
  onChange,
  className = '',
}) {
  const [open, setOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const generatedId = useId();
  const baseId = id ?? `select-${generatedId.replace(/:/g, '')}`;
  const listboxId = `${baseId}-listbox`;

  const selectedIndex = options.findIndex((opt) => opt.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : null;

  useEffect(() => {
    if (!open) return undefined;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const openMenu = (initialIndex) => {
    if (options.length === 0) return;
    const fallback = selectedIndex >= 0 ? selectedIndex : 0;
    setHighlightedIndex(initialIndex ?? fallback);
    setOpen(true);
  };

  const handleSelect = (option) => {
    onChange?.(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : 0);
      } else {
        setHighlightedIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu(selectedIndex >= 0 ? selectedIndex : options.length - 1);
      } else {
        setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (event.key === 'Home' && open) {
      event.preventDefault();
      setHighlightedIndex(0);
    } else if (event.key === 'End' && open) {
      event.preventDefault();
      setHighlightedIndex(options.length - 1);
    } else if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const active = options[highlightedIndex];
      if (active) {
        handleSelect(active);
      }
    } else if (event.key === 'Tab' && open) {
      setOpen(false);
    }
  };

  const activeDescendantId =
    open && highlightedIndex >= 0
      ? `${baseId}-option-${highlightedIndex}`
      : undefined;

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        id={baseId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={ariaLabelledBy}
        aria-activedescendant={activeDescendantId}
        aria-invalid={invalid}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border bg-bg/70 px-3.5 text-left text-sm transition-all duration-150 focus:outline-none ${
          invalid
            ? open
              ? 'border-danger ring-[3px] ring-danger/20'
              : 'border-danger focus-visible:ring-[3px] focus-visible:ring-danger/20'
            : open
              ? 'border-secondary ring-[3px] ring-secondary/20 dark:border-ring dark:ring-ring/25'
              : 'border-border hover:border-fg-muted/45 focus-visible:border-secondary focus-visible:ring-[3px] focus-visible:ring-secondary/20 dark:focus-visible:border-ring dark:focus-visible:ring-ring/25'
        }`}
      >
        <span
          className={
            selectedOption ? 'truncate font-medium text-fg' : 'truncate text-fg-muted/70'
          }
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <svg
          viewBox="0 0 16 16"
          className={`size-4 shrink-0 text-fg-muted transition-transform duration-200 ease-out motion-reduce:transition-none ${
            open ? 'rotate-180 text-fg' : 'rotate-0'
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </button>

      {/* Floating elevated dropdown option panel */}
      <div
        id={listboxId}
        role="listbox"
        aria-labelledby={ariaLabelledBy}
        className={`absolute inset-x-0 top-full z-40 mt-2 origin-top rounded-2xl border border-border bg-surface-elevated p-1.5 shadow-[0_16px_40px_rgba(8,8,8,0.14)] transition-all duration-150 ease-out motion-reduce:transition-none dark:shadow-[0_18px_46px_rgba(0,0,0,0.62)] ${
          open
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-1 scale-[0.98] opacity-0'
        }`}
      >
        {options.map((option, index) => {
          const isSelected = option.value === value;
          const isHighlighted = index === highlightedIndex;

          return (
            <button
              key={option.value}
              id={`${baseId}-option-${index}`}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={isSelected}
              onMouseEnter={() => setHighlightedIndex(index)}
              onClick={() => handleSelect(option)}
              className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3.5 text-left text-sm transition-colors ${
                isSelected
                  ? 'bg-secondary/10 font-semibold text-fg dark:bg-secondary/25'
                  : isHighlighted
                    ? 'bg-bg/85 text-fg'
                    : 'text-fg-muted hover:bg-bg/85 hover:text-fg'
              }`}
            >
              <span className="truncate">{option.label}</span>
              {isSelected ? (
                <svg
                  viewBox="0 0 16 16"
                  className="size-4 shrink-0 text-accent-text"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3.5 8.5l3 3 6-6.5" />
                </svg>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

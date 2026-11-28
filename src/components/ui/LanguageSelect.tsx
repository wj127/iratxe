import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { LOCALES, getLocale } from '../../i18n/config';
import { useLocale } from '../../i18n/LanguageContext';
import { ChevronDownIcon } from '../icons';

type LanguageMenuPosition = {
  top: number;
  left: number;
};

const MENU_GAP_PX = 6;
const MENU_MIN_WIDTH_PX = 168;

function readTriggerPosition(trigger: HTMLButtonElement): LanguageMenuPosition {
  const triggerRect = trigger.getBoundingClientRect();
  const maxLeft = Math.max(MENU_GAP_PX, window.innerWidth - MENU_MIN_WIDTH_PX - MENU_GAP_PX);

  return {
    top: triggerRect.bottom + MENU_GAP_PX,
    left: Math.min(triggerRect.left, maxLeft),
  };
}

export function LanguageSelect() {
  const { locale, setLocale, translate } = useLocale();
  const current = getLocale(locale);
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const ignoreOutsideUntilRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<LanguageMenuPosition | null>(null);

  function openMenu() {
    const trigger = triggerRef.current;

    if (!trigger) {
      return;
    }

    setMenuPosition(readTriggerPosition(trigger));
    // iOS can emit a second click for the same tap. Ignore it so the menu stays open.
    ignoreOutsideUntilRef.current = Date.now() + 400;
    setOpen(true);
  }

  function closeMenu() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    function isInsideMenu(eventTarget: EventTarget | null) {
      if (!(eventTarget instanceof Node)) {
        return false;
      }

      return (
        triggerRef.current?.contains(eventTarget) === true ||
        menuRef.current?.contains(eventTarget) === true
      );
    }

    function handleClick(event: MouseEvent) {
      if (isInsideMenu(event.target)) {
        return;
      }

      // Close here, on click, so the listener is still mounted when the
      // browser would otherwise follow a link under the tap.
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    function handleReposition() {
      const trigger = triggerRef.current;

      if (!trigger) {
        return;
      }

      setMenuPosition(readTriggerPosition(trigger));
    }

    document.addEventListener('click', handleClick, true);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open]);

  const menu =
    open && menuPosition && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={menuRef}
            id={menuId}
            role="listbox"
            aria-label={translate('languageSelectorAria')}
            style={{ top: menuPosition.top, left: menuPosition.left }}
            className="fixed z-50 flex max-h-[70svh] min-w-[168px] flex-col gap-0.5 overflow-y-auto rounded-card border border-border bg-surface p-1 shadow-lg"
          >
            {LOCALES.map((option) => {
              const selected = option.code === locale;

              return (
                <button
                  key={option.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLocale(option.code);
                    closeMenu();
                  }}
                  className={`flex w-full touch-manipulation cursor-pointer items-center gap-2 rounded-clear px-2 py-1.5 text-left font-ui text-menu-desc text-foreground outline-none hover:bg-subtle-fill focus-visible:bg-subtle-fill ${selected ? 'font-bold' : ''}`}
                >
                  <img
                    src={option.flagUrl}
                    alt=""
                    className="pointer-events-none h-[12px] w-[18px] rounded-flag object-cover"
                  />
                  <span className="pointer-events-none whitespace-nowrap">{option.nativeName}</span>
                </button>
              );
            })}
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={translate('languageSelectorAria')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          if (open) {
            // Ignore the extra click iOS fires on the same tap that opened the menu.
            if (Date.now() < ignoreOutsideUntilRef.current) {
              return;
            }

            closeMenu();
            return;
          }

          openMenu();
        }}
        className="inline-flex touch-manipulation items-center gap-heritage rounded-heritage border border-border bg-surface px-2 py-1 outline-none transition-colors hover:bg-subtle-fill focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <img
          src={current.flagUrl}
          alt={current.flagAlt}
          className="pointer-events-none h-[12px] w-[18px] rounded-flag object-cover"
        />
        <span className="pointer-events-none font-ui text-heritage font-bold text-muted whitespace-nowrap">
          {current.nativeName}
        </span>
        <ChevronDownIcon className="pointer-events-none size-3 text-muted" />
      </button>
      {menu}
    </>
  );
}

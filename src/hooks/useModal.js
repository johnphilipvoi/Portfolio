import { useEffect, useRef } from 'react';

// Both modal views share keyboard handling, scroll locking, and focus restoration.
export default function useModal(onClose) {
  const dialog = useRef(null);
  const initialFocus = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const root = document.getElementById('root');
    const wasInert = root.inert;
    const oldOverflow = document.body.style.overflow;
    root.inert = true;
    document.body.style.overflow = 'hidden';
    initialFocus.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const items = [...(dialog.current?.querySelectorAll('button, a[href], input, select, textarea, [tabindex]') || [])]
        .filter((item) => !item.disabled && item.tabIndex >= 0 && item.getClientRects().length > 0);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      root.inert = wasInert;
      document.body.style.overflow = oldOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [onClose]);

  return { dialog, initialFocus };
}

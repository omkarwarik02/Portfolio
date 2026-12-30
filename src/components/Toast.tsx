import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";

type ToastProps = {
  /** What to show, or null when there is nothing to show. */
  children: ReactNode;
  /** "alert" interrupts screen readers; "status" waits for a pause. */
  role: "status" | "alert";
  /** Adds a close button. */
  onClose?: () => void;
};

/**
 * A small pop-up at the top of the screen. Keep it mounted and pass null to hide it:
 * screen readers only announce changes inside a live region that is already on the page.
 */
export function Toast({ children, role, onClose }: ToastProps) {
  // Rendered in <body> so an animated parent can't shift its fixed position.
  return createPortal(
    <div role={role} className="pointer-events-none fixed inset-x-4 top-4 z-50 flex justify-center">
      <AnimatePresence>
        {children && (
          <motion.div
            className="pointer-events-auto flex max-w-column items-start gap-3 rounded-2xl bg-ink px-4 py-3 text-meta text-bg shadow-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="m-0 min-w-0 break-words">{children}</p>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="-my-1 -mr-1.5 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-lg leading-none outline-offset-2 focus-visible:outline-2 focus-visible:outline-bg"
              >
                ×
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}

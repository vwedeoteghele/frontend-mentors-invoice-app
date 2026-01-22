import React, { useEffect, useRef, useState } from "react";

const InvoiceFormDrawer = () => {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Prevent body scroll while open
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev;
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // optional: focus first focusable inside drawer when it opens
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        panelRef.current
          ?.querySelector<HTMLElement>("button, input, a")
          ?.focus();
      }, 120); // after animation start
    }
  }, [open]);

  return (
    <aside className="relative">
      {/* Sidebar action */}
      <div className="p-4">
        <button
          onClick={() => setOpen(true)}
          className="px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700"
        >
          New Invoice
        </button>
      </div>

      {/* Backdrop */}
      <div
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-200 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer panel (slides in from the left) */}
      <div
        role="dialog"
        aria-modal={open}
        aria-hidden={!open}
        ref={panelRef}
        className={`fixed inset-y-0 left-0 z-50 w-80 max-w-full bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="p-4 flex items-center justify-between border-b">
          <h3 className="text-lg font-semibold">New Invoice</h3>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close drawer"
            className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Drawer body — replace with your form later */}
        <div className="p-4">
          <p className="text-sm text-gray-500">Form goes here (placeholder)</p>
          <div className="mt-4">
            <button
              className="px-3 py-1 rounded bg-gray-200"
              onClick={() => setOpen(false)}
            >
              Dummy action (closes)
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default InvoiceFormDrawer;

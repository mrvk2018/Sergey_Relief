import { X } from "lucide-react";
import { type ReactNode, useEffect } from "react";

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-label="Закрыть"
        onClick={onClose}
      />
      <div
        className={`relative max-h-[90vh] overflow-y-auto rounded-3xl border border-white/60 bg-[#F7F5F0] p-6 shadow-2xl theme-spa:border-[#C8A252]/30 theme-spa:bg-[#1E2A27] ${
          wide ? "max-w-3xl w-full" : "max-w-md w-full"
        }`}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          {title ? (
            <h2 className="text-lg font-semibold text-[#1E5646] theme-spa:text-[#C8A252]">
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-[#1E5646]/70 hover:bg-black/5 theme-spa:text-[#C8A252]/80"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
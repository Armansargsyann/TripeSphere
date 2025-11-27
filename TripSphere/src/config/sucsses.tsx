import { useEffect } from "react";


interface SuccsesProps {
  visible: boolean;
  message?: string;
  duration?: number; // ms before auto-hide (0 = never)
  onClose?: () => void;
}

// Default export a simple, accessible success banner/toast
export default function Succses({
  visible,
  message = "Operation completed successfully",
  duration = 3000,
  onClose,
}: SuccsesProps) {
  useEffect(() => {
    if (!visible) return;
    if (duration > 0) {
      const t = setTimeout(() => {
        onClose?.();
      }, duration);
      return () => clearTimeout(t);
    }
  }, [visible, duration, onClose]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-6 right-6 z-50 max-w-sm w-full shadow-lg rounded-2xl overflow-hidden border border-green-200 bg-white"
    >
      <div className="p-4 flex gap-3 items-start">
        <div className="flex-shrink-0 mt-0.5">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="flex-1">
          <p className="font-semibold text-sm text-gray-900">Success</p>
          <p className="text-sm text-gray-600 mt-1">{message}</p>
        </div>

        <div className="flex items-start">
          <button
            aria-label="Close success message"
            onClick={() => onClose?.()}
            className="p-1 rounded-md hover:bg-gray-100"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}


import React from "react";

const XMarkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="w-5 h-5"
  >
    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
  </svg>
);

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const MymodalForPost = ({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) => {
  if (!isOpen) return null;

  const handleContentClick = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <>
      {/* BACKDROP */}
      <div
        className="
          fixed inset-0 
          bg-black/70 backdrop-blur-xl 
          z-50 flex justify-center items-center p-4
          transition-opacity duration-300
        "
        onClick={onClose}
      >
        {/* MODAL CARD */}
        <div
          className="
            relative w-full max-w-2xl 
            rounded-3xl overflow-hidden
            bg-white/5 backdrop-blur-2xl 
            border border-white/10
            shadow-[0_0_45px_rgba(0,0,0,0.75)]
            animate-[fadeIn_0.25s_ease-out]
          "
          onClick={handleContentClick}
        >
          {/* TOP GRADIENT LINE */}
          <div
            className="
              absolute top-0 left-0 w-full h-[3px]
              bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-500
              opacity-90
            "
          />

          {/* HEADER */}
          <div className="
            flex justify-between items-center
            p-5 border-b border-white/10
          ">
            <h3 className="text-xl font-bold text-white tracking-wide drop-shadow">
              {title}
            </h3>

            <button
              onClick={onClose}
              className="
                text-white/70 hover:text-white 
                bg-white/10 hover:bg-white/20
                rounded-full p-2 backdrop-blur-xl
                transition-all
              "
            >
              <XMarkIcon />
            </button>
          </div>

          {/* BODY */}
          <div className="p-6 max-h-[70vh] overflow-y-auto text-white/80">
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

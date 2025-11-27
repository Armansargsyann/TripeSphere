import { motion } from "framer-motion";

export default function LoadingSpinner() {
  return (
    <div className="w-full h-full flex items-center justify-center py-20">
      <motion.div
        className="
          h-14 w-14 
          rounded-full 
          border-[4px] border-cyan-400 
          border-t-transparent 
          shadow-[0_0_25px_rgba(0,255,255,0.35)]
          backdrop-blur-xl
        "
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 0.9,
          ease: "linear",
        }}
      />
    </div>
  );
}

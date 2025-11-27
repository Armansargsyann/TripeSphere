
import { motion } from "framer-motion";

const gradientColors = [
  "linear-gradient(135deg, #6366F1, #A855F7, #EC4899, #F97316)",
  "linear-gradient(135deg, #A855F7, #EC4899, #F97316, #6366F1)",
  "linear-gradient(135deg, #EC4899, #F97316, #6366F1, #A855F7)",
  "linear-gradient(135deg, #F97316, #6366F1, #A855F7, #EC4899)",
  "linear-gradient(135deg, #6366F1, #A855F7, #EC4899, #F97316)", 
];

export default function AnimatedGradient() {
  return (
    <motion.div
      
      className="fixed inset-0 -z-10"
      animate={{ background: gradientColors }}
      transition={{
        duration: 15, 
        ease: "linear", 
        repeat: Infinity, 
      }}
    />
  );
}
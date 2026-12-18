
import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

function Button({
  children,
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className={`rounded-full bg-cyan-500 px-7 py-3.5 font-bold text-white shadow-lg shadow-cyan-500/20 transition-colors hover:bg-cyan-600 ${className}`}
    >
      {children}
    </motion.button>
  );
}

export default Button;

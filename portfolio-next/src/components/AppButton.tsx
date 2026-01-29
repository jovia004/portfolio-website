'use client';

import { motion } from 'framer-motion';

interface AppButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export default function AppButton({ text, onClick, className = '' }: AppButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      type="button"
      className={`
        bg-primary text-white font-fredoka text-sm
        px-6 py-3 rounded-full
        hover:bg-opacity-90 transition-colors
        shadow-lg hover:shadow-xl
        cursor-pointer select-none
        ${className}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{ pointerEvents: 'auto' }}
    >
      {text}
    </motion.button>
  );
}

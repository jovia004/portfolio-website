'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface TiltWrapperProps {
  children: ReactNode;
  className?: string;
  scale?: boolean;
}

export default function TiltWrapper({
  children,
  className = '',
  scale = false,
}: TiltWrapperProps) {
  return (
    <motion.div
      className={className}
      whileHover={{
        scale: scale ? 1.05 : 1,
        rotateX: -3,
        rotateY: 3,
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
}

'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface AppCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  bgImage?: string;
  onClick?: () => void;
  noPadding?: boolean;
  noTilt?: boolean;
}

export default function AppCard({
  children,
  className = '',
  style,
  bgImage,
  onClick,
  noPadding = false,
  noTilt = false,
}: AppCardProps) {
  const baseClasses = `
    bg-cardColor rounded-4xl shadow-md
    ${noPadding ? '' : 'p-6 md:p-8'}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  const backgroundStyle = bgImage
    ? {
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        ...style,
      }
    : style;

  if (noTilt) {
    return (
      <div
        className={baseClasses}
        style={backgroundStyle}
        onClick={onClick}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={baseClasses}
      style={backgroundStyle}
      onClick={onClick}
      whileHover={{
        rotateX: -3,
        rotateY: 3,
        scale: 1.01,
        transition: { duration: 0.2 },
      }}
    >
      {children}
    </motion.div>
  );
}

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { texts, images } from '@/lib/constants';

export default function MapCard() {
  return (
    <a
      href={texts.chennai}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full max-w-[320px]"
    >
      <motion.div
        className="aspect-square rounded-4xl shadow-md overflow-hidden cursor-pointer relative"
        style={{
          backgroundImage: `url(${images.mapPlaceholder})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Image
              src={images.mapMarker}
              alt="Location marker"
              width={100}
              height={100}
              className="drop-shadow-lg"
            />
          </motion.div>
        </div>
      </motion.div>
    </a>
  );
}

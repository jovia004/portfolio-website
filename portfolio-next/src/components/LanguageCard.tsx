'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { texts, languages } from '@/lib/constants';
import AppCard from './AppCard';

export default function LanguageCard() {
  return (
    <AppCard className="w-full max-w-[700px] min-h-[320px] flex flex-col items-center justify-between py-8">
      <h3 className="font-fredoka text-lg md:text-xl text-secondary text-center px-4">
        {texts.languageTitle}
      </h3>

      <div className="flex flex-wrap justify-center gap-4 md:gap-8 my-6">
        {languages.map((lang) => (
          <motion.div
            key={lang.name}
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <div className="w-24 md:w-28 py-3 border border-secondary rounded-xl bg-white flex flex-col items-center shadow-sm">
              <span className="font-bold text-primary">{lang.symbol}</span>
              <div className="h-7 my-3 flex items-center justify-center">
                <Image
                  src={lang.image}
                  alt={lang.name}
                  width={28}
                  height={28}
                  style={{ filter: 'invert(29%) sepia(93%) saturate(1352%) hue-rotate(230deg) brightness(87%) contrast(96%)' }}
                />
              </div>
              <span className="font-fira text-sm">{lang.name}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-center">
        <span className="font-bold text-primary">◊ </span>
        <span className="font-fira text-xs text-gray-500">{texts.rws}</span>
      </p>
    </AppCard>
  );
}

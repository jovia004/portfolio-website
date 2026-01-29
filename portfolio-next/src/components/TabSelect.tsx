'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { texts } from '@/lib/constants';
import TiltWrapper from './TiltWrapper';

interface TabSelectProps {
  tabs: string[];
  activeTab: number;
  onTabChange: (index: number) => void;
}

export default function TabSelect({ tabs, activeTab, onTabChange }: TabSelectProps) {
  return (
    <TiltWrapper scale className="inline-block">
      <div className="bg-cardColor rounded-full p-1.5 shadow-md flex gap-1">
        {tabs.map((tab, index) => (
          <motion.button
            key={tab}
            onClick={() => onTabChange(index)}
            className={`
              relative px-6 py-2 rounded-full font-fredoka text-sm
              transition-colors duration-200
              ${activeTab === index ? 'text-white' : 'text-secondary hover:text-primary'}
            `}
          >
            {activeTab === index && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-primary rounded-full"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}
            <span className="relative z-10">{tab}</span>
          </motion.button>
        ))}
      </div>
    </TiltWrapper>
  );
}

interface HeaderProps {
  activeTab: number;
  onTabChange: (index: number) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  const tabs = [texts.timeline, texts.about, texts.work];

  return (
    <header className="w-full py-6 md:py-12 px-6 md:px-16">
      {/* Mobile Layout */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        <TiltWrapper scale>
          <h1 className="font-fredoka text-2xl text-secondary">{texts.name}</h1>
        </TiltWrapper>
        <TabSelect tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
      </div>

      {/* Desktop Layout */}
      <div className="hidden md:flex items-center justify-between">
        <TiltWrapper scale>
          <h1 className="font-fredoka text-2xl text-secondary">{texts.name}</h1>
        </TiltWrapper>
        
        <TabSelect tabs={tabs} activeTab={activeTab} onTabChange={onTabChange} />
        
        <TiltWrapper scale>
          <a
            href={texts.mail}
            className="font-fira text-sm text-secondary hover:text-primary transition-colors px-6 py-2"
          >
            {texts.contact}
          </a>
        </TiltWrapper>
      </div>
    </header>
  );
}

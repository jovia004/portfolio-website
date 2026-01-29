'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { texts, images } from '@/lib/constants';
import { getIndiaTime } from '@/lib/utils';
import AppCard from './AppCard';

export default function ContactCard() {
  const [time, setTime] = useState({ hour: '00', minute: '00', dayPeriod: 'am' });

  useEffect(() => {
    setTime(getIndiaTime());
    const interval = setInterval(() => {
      setTime(getIndiaTime());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const socialLinks = [
    { icon: images.iconGmail, url: texts.mail, alt: 'Email' },
    { icon: images.iconLinkedin, url: texts.linkedin, alt: 'LinkedIn' },
    { icon: images.iconGithub, url: texts.github, alt: 'GitHub' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="grid grid-cols-2 gap-4 w-full max-w-[320px]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Time Card */}
      <motion.div variants={itemVariants}>
        <AppCard className="aspect-square flex flex-col items-center justify-center !p-4" noTilt>
          <span className="font-fira text-xs text-gray-500">RN it&apos;s</span>
          <span className="font-fredoka text-2xl md:text-3xl text-secondary leading-none mt-2">
            {time.hour}:{time.minute}
          </span>
          <span className="font-fredoka text-xl text-secondary">{time.dayPeriod}</span>
          <span className="font-fira text-xs text-gray-500 mt-2">in India</span>
        </AppCard>
      </motion.div>

      {/* Social Links */}
      {socialLinks.map((link) => (
        <motion.div key={link.alt} variants={itemVariants}>
          <a href={link.url} target="_blank" rel="noopener noreferrer" className="block">
            <AppCard className="aspect-square flex items-center justify-center hover:bg-grey transition-colors cursor-pointer !p-4">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Image
                  src={link.icon}
                  alt={link.alt}
                  width={48}
                  height={48}
                />
              </motion.div>
            </AppCard>
          </a>
        </motion.div>
      ))}
    </motion.div>
  );
}

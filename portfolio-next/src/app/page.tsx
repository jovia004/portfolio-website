'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from '@/components/TabSelect';
import TimelinePage from '@/components/TimelinePage';
import AboutPage from '@/components/AboutPage';
import WorkPage from '@/components/WorkPage';

const pages = [
  { component: TimelinePage, key: 'timeline' },
  { component: AboutPage, key: 'about' },
  { component: WorkPage, key: 'work' },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState(1); // Start on About page (index 1)

  const ActiveComponent = pages[activeTab].component;

  return (
    <main className="min-h-screen bg-bgColor">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={pages[activeTab].key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full overflow-auto hide-scrollbar"
          style={{ height: 'calc(100vh - 120px)' }}
        >
          <ActiveComponent />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}

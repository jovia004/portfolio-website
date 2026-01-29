'use client';

import { motion } from 'framer-motion';
import { allProjects, texts, toolIcons, ToolName } from '@/lib/constants';
import AppCard from './AppCard';
import AppButton from './AppButton';

export default function WorkPage() {
  // Reverse projects to show newest first
  const projects = [...allProjects].reverse();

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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto px-6 md:px-24 py-4 md:py-12">
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4 auto-rows-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project) => (
          <motion.div key={project.number} variants={itemVariants}>
            <AppCard className="h-full flex flex-col">
              {/* Project header */}
              <div className="mb-3">
                <span className="font-fredoka text-lg text-secondary">
                  {texts.projectNo}{project.number} -{' '}
                </span>
                <span className="font-fira text-base text-secondary">
                  {project.name}
                </span>
              </div>

              {/* Role */}
              <p className="mb-3">
                <span className="font-fira text-sm font-bold">{texts.role}</span>
                <span className="font-fira text-sm">{project.role}</span>
              </p>

              {/* Description */}
              <p className="font-fira text-sm text-secondary leading-relaxed text-justify mb-4 flex-grow">
                {project.desc}
              </p>

              {/* Tools and Action */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-auto">
                {/* Tool icons */}
                <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
                  {project.tools.map((tool) => (
                    <motion.div
                      key={tool}
                      className="w-12 h-12 flex items-center justify-center text-2xl cursor-default"
                      title={tool}
                      whileHover={{ scale: 1.2 }}
                    >
                      {toolIcons[tool as ToolName]}
                    </motion.div>
                  ))}
                </div>

                {/* Action button */}
                {project.action && project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <AppButton text={project.action} />
                  </a>
                )}
              </div>
            </AppCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

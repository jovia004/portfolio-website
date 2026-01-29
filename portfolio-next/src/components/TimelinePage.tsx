'use client';

import { experiences } from '@/lib/constants';
import AppCard from './AppCard';
import SlideIn from './SlideIn';

export default function TimelinePage() {
  return (
    <div className="w-full max-w-[850px] mx-auto px-6 py-4 md:py-12">
      <div className="flex flex-col items-center">
        {experiences.map((exp, index) => (
          <div key={exp.title + exp.company} className="w-full">
            <SlideIn index={index}>
              <AppCard className="w-full">
                <div className="flex items-start gap-3">
                  {/* Timeline dot */}
                  <div className="w-3 h-3 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                  
                  <div className="flex-1">
                    <h3 className="font-fredoka text-lg md:text-xl text-secondary">
                      {exp.title}
                    </h3>
                    
                    <div className="ml-0 mt-2">
                      <p className="font-fira text-base text-secondary">
                        {exp.company}
                      </p>
                      <p className="font-fira text-sm text-gray-500 mt-1">
                        {exp.period}
                      </p>
                      <p className="font-fira text-sm text-secondary mt-3 leading-relaxed text-justify">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AppCard>
            </SlideIn>
            
            {/* Connector line */}
            {index < experiences.length - 1 && (
              <div className="flex justify-center py-2">
                <div className="w-0.5 h-6 bg-primary/30" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

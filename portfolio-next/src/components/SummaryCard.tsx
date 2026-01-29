'use client';

import Image from 'next/image';
import { texts, images } from '@/lib/constants';
import AppCard from './AppCard';
import AppButton from './AppButton';

export default function SummaryCard() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = images.resume;
    link.download = 'John_Vianny_Resume_2024.docx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AppCard className="w-full max-w-[700px] min-h-[320px] flex flex-col justify-between">
      <p className="font-fira text-sm md:text-base leading-relaxed text-justify">
        <span>{texts.im}</span>
        <span className="font-fredoka text-xl text-primary">{texts.name}</span>
        <span>{texts.summary}</span>
        <span className="font-bold">{texts.web}</span>
        <span>, </span>
        <span className="font-bold">{texts.api}</span>
        <span>, </span>
        <span className="font-bold">{texts.microservices}</span>
        <span>.</span>
      </p>

      <div className="flex items-end justify-between mt-6">
        <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden ml-0 md:ml-8 flex-shrink-0">
          <Image
            src={images.profile}
            alt="John Vianny"
            fill
            className="object-cover"
            priority
          />
        </div>

        <AppButton text={texts.resume} onClick={handleDownloadResume} />
      </div>
    </AppCard>
  );
}

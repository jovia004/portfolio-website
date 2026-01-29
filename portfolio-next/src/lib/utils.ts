// Get current time in India
export function getIndiaTime() {
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  
  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(now);
  
  const hour = parts.find(p => p.type === 'hour')?.value || '00';
  const minute = parts.find(p => p.type === 'minute')?.value || '00';
  const dayPeriod = parts.find(p => p.type === 'dayPeriod')?.value?.toLowerCase() || 'am';
  
  return { hour, minute, dayPeriod };
}

// Card width calculation based on viewport
export function getCardWidth(isMobile: boolean): number {
  return isMobile ? 300 : 320;
}

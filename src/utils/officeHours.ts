import { useEffect, useState } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';

export interface OfficeStatus {
  showBadge: boolean;
  isOpen: boolean;
  badgeText: 'Open now' | 'Closed' | null;
  displayHours: string;
  istTimeFormatted: string;
}

const SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatTime12h(hour24: number, minute: number): string {
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  if (minute === 0) {
    return `${hour12} ${period}`;
  }
  return `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
}

/**
 * Computes office hours status in India time (Asia/Kolkata) from BUSINESS_CONFIG.hours.
 * Until closing time and open days are confirmed, returns showBadge: false and "Opens 10 AM".
 */
export function getOfficeStatus(now: Date = new Date()): OfficeStatus {
  const hoursConfig = BUSINESS_CONFIG.hours;

  const istTimeFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: hoursConfig.timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  if (
    !hoursConfig.isConfirmed ||
    hoursConfig.closesHour === null ||
    hoursConfig.closesMinute === null ||
    hoursConfig.daysOpen === null
  ) {
    return {
      showBadge: false,
      isOpen: false,
      badgeText: null,
      displayHours: hoursConfig.opensLabel,
      istTimeFormatted,
    };
  }

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: hoursConfig.timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const dayIndex = SHORT_TO_INDEX[getPart('weekday')] ?? 0;
  const hour = Number.parseInt(getPart('hour'), 10) || 0;
  const minute = Number.parseInt(getPart('minute'), 10) || 0;
  const minutesOfDay = hour * 60 + minute;

  const openMinutes = hoursConfig.opensHour * 60 + hoursConfig.opensMinute;
  const closeMinutes = hoursConfig.closesHour * 60 + hoursConfig.closesMinute;

  const isWorkday = hoursConfig.daysOpen.includes(dayIndex);
  const isOpen = isWorkday && minutesOfDay >= openMinutes && minutesOfDay < closeMinutes;

  const opensFormatted = formatTime12h(hoursConfig.opensHour, hoursConfig.opensMinute);
  const closesFormatted = formatTime12h(hoursConfig.closesHour, hoursConfig.closesMinute);

  return {
    showBadge: true,
    isOpen,
    badgeText: isOpen ? 'Open now' : 'Closed',
    displayHours: `${opensFormatted} – ${closesFormatted} IST`,
    istTimeFormatted,
  };
}

export function useOfficeStatus(): OfficeStatus {
  const [status, setStatus] = useState<OfficeStatus>(() => getOfficeStatus());

  useEffect(() => {
    const sync = () => setStatus(getOfficeStatus());
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}

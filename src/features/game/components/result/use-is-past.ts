import { useEffect, useState } from 'react';

/** Whether `delay` milliseconds have passed since the component appeared, or since `delay` was no longer null. */
export function useIsPast(delay: number | null) {
  const [isPast, setIsPast] = useState(delay === 0);

  useEffect(() => {
    if (delay === null) {
      return;
    }

    const timeout = setTimeout(() => {
      setIsPast(true);
    }, delay);

    return () => {
      clearTimeout(timeout);
    };
  }, [delay]);

  return isPast;
}

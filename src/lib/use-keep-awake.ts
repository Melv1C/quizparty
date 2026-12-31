import { useEffect } from 'react';

const requestLock = async () => {
  try {
    return await navigator.wakeLock.request('screen');
  } catch {
    // WARNING: many TVs and any page without HTTPS have no wake lock, whatever the types say
    return null;
  }
};

const release = async (request: ReturnType<typeof requestLock>) => {
  const lock = await request;

  await lock?.release();
};

/** Ask the device to keep its screen on while the component is there. */
export function useKeepAwake() {
  useEffect(() => {
    let lock = requestLock();

    // WARNING: the browser drops the lock each time it hides the page
    const askAgain = () => {
      if (document.visibilityState === 'visible') {
        lock = requestLock();
      }
    };

    document.addEventListener('visibilitychange', askAgain);

    return () => {
      document.removeEventListener('visibilitychange', askAgain);

      void release(lock);
    };
  }, []);
}

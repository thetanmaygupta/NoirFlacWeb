import { useEffect, useState } from 'react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-[var(--m3-accent-border)] bg-[var(--m3-surface-high)]/95 px-3.5 py-2 text-xs font-medium text-[var(--m3-text)] shadow-xl backdrop-blur-md"
    >
      <span className="h-2 w-2 rounded-full bg-[var(--m3-primary)]" />
      <span>Offline mode — showing cached screens</span>
    </div>
  );
}

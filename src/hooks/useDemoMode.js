import { useEffect, useState } from 'react';

// When the URL contains ?demo=true the dashboard auto-plays through every month
// at a fixed interval — useful as an animated embed on a portfolio page.
// Returns { isDemo, isPlaying, toggle } and drives the selected month via the
// provided setter. Cleans up its interval on unmount / when paused.
export default function useDemoMode({ months, setMonth, intervalMs = 800 }) {
  const isDemo =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('demo') === 'true';

  const [isPlaying, setIsPlaying] = useState(isDemo);

  useEffect(() => {
    if (!isPlaying || months.length === 0) return undefined;

    const id = setInterval(() => {
      setMonth((current) => {
        const idx = months.indexOf(current);
        const next = (idx + 1) % months.length; // loop back to the start
        return months[next];
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [isPlaying, months, setMonth, intervalMs]);

  return {
    isDemo,
    isPlaying,
    toggle: () => setIsPlaying((p) => !p),
  };
}

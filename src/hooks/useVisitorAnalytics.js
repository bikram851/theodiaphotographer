import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'odia_grapher_visitor_stats_v1';
const SESSION_KEY = 'odia_grapher_session_counted';

const TRACKED_SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'puri', label: 'Puri' },
  { id: 'bhubaneswar', label: 'Bhubaneswar' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'portfolio', label: 'Gallery' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'contact', label: 'Contact' },
];

function loadStoredStats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visits: 0, totalSeconds: 0, allTimeMaxScroll: 0 };
    const parsed = JSON.parse(raw);
    return {
      visits: Number(parsed.visits) || 0,
      totalSeconds: Number(parsed.totalSeconds) || 0,
      allTimeMaxScroll: Number(parsed.allTimeMaxScroll) || 0,
    };
  } catch {
    return { visits: 0, totalSeconds: 0, allTimeMaxScroll: 0 };
  }
}

function saveStoredStats(stats) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function getDeviceInfo() {
  if (typeof window === 'undefined') return 'Desktop';
  const w = window.innerWidth;
  const kind = w < 640 ? 'Mobile' : w < 1024 ? 'Tablet' : 'Desktop';
  return `${kind} · ${w}×${window.innerHeight}`;
}

export function formatDuration(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useVisitorAnalytics() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [maxScrollSession, setMaxScrollSession] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [stored, setStored] = useState(() => loadStoredStats());
  const [viewedSections, setViewedSections] = useState(['hero']);
  const [deviceInfo, setDeviceInfo] = useState(() => getDeviceInfo());

  // Count visit once per browser session
  useEffect(() => {
    const alreadyCounted = sessionStorage.getItem(SESSION_KEY);
    if (!alreadyCounted) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setStored((prev) => {
        const next = { ...prev, visits: prev.visits + 1 };
        saveStoredStats(next);
        return next;
      });
    }
  }, []);

  // Track active visit duration (pauses when tab is hidden)
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.hidden) return;
      setSessionSeconds((s) => s + 1);
      setStored((prev) => {
        const next = { ...prev, totalSeconds: prev.totalSeconds + 1 };
        saveStoredStats(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Track scroll percentage and max scroll depth
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const pct = Math.round(ratio * 100);

      setScrollPercent(pct);
      setMaxScrollSession((prevMax) => {
        const nextMax = Math.max(prevMax, pct);
        setStored((prevStored) => {
          if (nextMax <= prevStored.allTimeMaxScroll) return prevStored;
          const updated = { ...prevStored, allTimeMaxScroll: nextMax };
          saveStoredStats(updated);
          return updated;
        });
        return nextMax;
      });
    };

    const onResize = () => setDeviceInfo(getDeviceInfo());

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Track sections explored via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setViewedSections((prev) =>
              prev.includes(entry.target.id) ? prev : [...prev, entry.target.id]
            );
          }
        });
      },
      { threshold: 0.25 }
    );

    TRACKED_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const resetAnalytics = useCallback(() => {
    const fresh = { visits: 1, totalSeconds: sessionSeconds, allTimeMaxScroll: maxScrollSession };
    setStored(fresh);
    saveStoredStats(fresh);
  }, [sessionSeconds, maxScrollSession]);

  return {
    scrollPercent,
    maxScrollSession,
    sessionSeconds,
    visits: Math.max(1, stored.visits),
    totalSeconds: stored.totalSeconds,
    allTimeMaxScroll: Math.max(maxScrollSession, stored.allTimeMaxScroll),
    viewedSections,
    trackedSections: TRACKED_SECTIONS,
    deviceInfo,
    resetAnalytics,
  };
}

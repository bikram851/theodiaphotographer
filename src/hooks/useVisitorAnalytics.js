import { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchGlobalVisits,
  isGlobalSyncEnabled,
  recordGlobalVisitStart,
  updateGlobalVisit,
} from '../services/globalAnalytics';

const STORAGE_KEY = 'odia_grapher_visitor_stats_v2';
const SESSION_KEY = 'odia_grapher_session_id';

const TRACKED_SECTIONS = [
  { id: 'hero', label: 'Hero' },
  { id: 'puri', label: 'Puri' },
  { id: 'bhubaneswar', label: 'Bhubaneswar' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'portfolio', label: 'Gallery' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'contact', label: 'Contact' },
];

function getDeviceInfo() {
  if (typeof window === 'undefined') return 'Desktop';
  const w = window.innerWidth;
  const kind = w < 640 ? 'Mobile' : w < 1024 ? 'Tablet' : 'Desktop';
  return `${kind} · ${w}×${window.innerHeight}`;
}

function getSourceInfo() {
  if (typeof document === 'undefined' || !document.referrer) return 'Direct';
  try {
    return new URL(document.referrer).hostname || 'Direct';
  } catch {
    return 'Direct';
  }
}

function loadStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { visits: 0, totalSeconds: 0, allTimeMaxScroll: 0, visitHistory: [] };
    const parsed = JSON.parse(raw);
    return {
      visits: Number(parsed.visits) || 0,
      totalSeconds: Number(parsed.totalSeconds) || 0,
      allTimeMaxScroll: Number(parsed.allTimeMaxScroll) || 0,
      visitHistory: Array.isArray(parsed.visitHistory) ? parsed.visitHistory : [],
    };
  } catch {
    return { visits: 0, totalSeconds: 0, allTimeMaxScroll: 0, visitHistory: [] };
  }
}

function saveStored(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function formatDuration(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTimestamp(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function useVisitorAnalytics() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [maxScrollSession, setMaxScrollSession] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [stored, setStored] = useState(() => loadStored());
  const [viewedSections, setViewedSections] = useState(['hero']);
  const [deviceInfo, setDeviceInfo] = useState(() => getDeviceInfo());
  const [globalVisits, setGlobalVisits] = useState(null);
  const [loadingGlobal, setLoadingGlobal] = useState(false);
  const [activityLog, setActivityLog] = useState(() => [
    {
      id: `act-${Date.now()}`,
      time: new Date().toISOString(),
      type: 'visit',
      detail: `Started visit (${getDeviceInfo()} · ${getSourceInfo()})`,
    },
  ]);

  const currentVisitIdRef = useRef(null);
  const recordedMilestonesRef = useRef(new Set());
  const recordedSectionsRef = useRef(new Set(['hero']));
  const latestMetricsRef = useRef({ durationSeconds: 0, maxScroll: 0, sections: ['hero'] });

  const pushActivity = useCallback((type, detail) => {
    setActivityLog((prev) => [
      { id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, time: new Date().toISOString(), type, detail },
      ...prev.slice(0, 49),
    ]);
  }, []);

  // Initialize or resume current session's visit record
  useEffect(() => {
    let visitId = sessionStorage.getItem(SESSION_KEY);
    if (!visitId) {
      visitId = `visit-${Date.now()}`;
      sessionStorage.setItem(SESSION_KEY, visitId);
      currentVisitIdRef.current = visitId;

      setStored((prev) => {
        const nextVisitNumber = prev.visits + 1;
        const newRecord = {
          id: visitId,
          visitNumber: nextVisitNumber,
          startedAt: new Date().toISOString(),
          durationSeconds: 0,
          maxScroll: 0,
          sections: ['hero'],
          device: getDeviceInfo(),
          source: getSourceInfo(),
        };
        const next = {
          ...prev,
          visits: nextVisitNumber,
          visitHistory: [newRecord, ...prev.visitHistory].slice(0, 50),
        };
        saveStored(next);
        recordGlobalVisitStart(newRecord);
        return next;
      });
    } else {
      currentVisitIdRef.current = visitId;
    }
  }, []);

  // Tick active session duration (pauses when tab is hidden)
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.hidden) return;
      setSessionSeconds((s) => {
        const nextSec = s + 1;
        latestMetricsRef.current.durationSeconds = nextSec;
        if (isGlobalSyncEnabled && nextSec % 10 === 0) {
          updateGlobalVisit(currentVisitIdRef.current, {
            duration_seconds: nextSec,
            max_scroll: latestMetricsRef.current.maxScroll,
            sections: latestMetricsRef.current.sections,
          });
        }
        return nextSec;
      });
      setStored((prev) => {
        const vid = currentVisitIdRef.current;
        const nextHistory = prev.visitHistory.map((item) =>
          item.id === vid ? { ...item, durationSeconds: (item.durationSeconds || 0) + 1 } : item
        );
        const next = {
          ...prev,
          totalSeconds: prev.totalSeconds + 1,
          visitHistory: nextHistory,
        };
        saveStored(next);
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Track scroll percentage, max scroll, and 25/50/75/100 milestones
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      const pct = Math.round(ratio * 100);

      setScrollPercent(pct);

      [25, 50, 75, 100].forEach((m) => {
        if (pct >= m && !recordedMilestonesRef.current.has(m)) {
          recordedMilestonesRef.current.add(m);
          pushActivity('scroll', `Scrolled to ${m}% depth`);
        }
      });

      setMaxScrollSession((prevMax) => {
        const nextMax = Math.max(prevMax, pct);
        if (nextMax > prevMax) {
          setStored((prevStored) => {
            const vid = currentVisitIdRef.current;
            const nextHistory = prevStored.visitHistory.map((item) =>
              item.id === vid ? { ...item, maxScroll: Math.max(item.maxScroll || 0, nextMax) } : item
            );
            const updated = {
              ...prevStored,
              allTimeMaxScroll: Math.max(prevStored.allTimeMaxScroll, nextMax),
              visitHistory: nextHistory,
            };
            saveStored(updated);
            return updated;
          });
        }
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
  }, [pushActivity]);

  // Track sections explored via IntersectionObserver
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            const secId = entry.target.id;
            const secObj = TRACKED_SECTIONS.find((s) => s.id === secId);

            if (!recordedSectionsRef.current.has(secId)) {
              recordedSectionsRef.current.add(secId);
              if (secObj) {
                pushActivity('section', `Explored ${secObj.label} section`);
              }
            }

            setViewedSections((prev) => (prev.includes(secId) ? prev : [...prev, secId]));

            setStored((prevStored) => {
              const vid = currentVisitIdRef.current;
              const nextHistory = prevStored.visitHistory.map((item) => {
                if (item.id !== vid) return item;
                const existing = Array.isArray(item.sections) ? item.sections : [];
                if (existing.includes(secId)) return item;
                return { ...item, sections: [...existing, secId] };
              });
              const updated = { ...prevStored, visitHistory: nextHistory };
              saveStored(updated);
              return updated;
            });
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
  }, [pushActivity]);

  // Flush latest metrics to global database when visitor leaves or switches tab
  useEffect(() => {
    if (!isGlobalSyncEnabled) return undefined;
    const flush = () => {
      updateGlobalVisit(currentVisitIdRef.current, {
        duration_seconds: latestMetricsRef.current.durationSeconds,
        max_scroll: latestMetricsRef.current.maxScroll,
        sections: latestMetricsRef.current.sections,
      });
    };
    window.addEventListener('pagehide', flush);
    return () => window.removeEventListener('pagehide', flush);
  }, []);

  // Keep latestMetricsRef in sync with maxScrollSession and viewedSections
  useEffect(() => {
    latestMetricsRef.current.maxScroll = maxScrollSession;
    latestMetricsRef.current.sections = viewedSections;
  }, [maxScrollSession, viewedSections]);

  const refreshGlobalVisits = useCallback(async () => {
    if (!isGlobalSyncEnabled) return;
    setLoadingGlobal(true);
    const rows = await fetchGlobalVisits(100);
    if (rows) setGlobalVisits(rows);
    setLoadingGlobal(false);
  }, []);

  const resetAnalytics = useCallback(() => {
    const vid = currentVisitIdRef.current || `visit-${Date.now()}`;
    const currentRecord = {
      id: vid,
      visitNumber: 1,
      startedAt: new Date().toISOString(),
      durationSeconds: sessionSeconds,
      maxScroll: maxScrollSession,
      sections: viewedSections,
      device: getDeviceInfo(),
      source: getSourceInfo(),
    };
    const fresh = {
      visits: 1,
      totalSeconds: sessionSeconds,
      allTimeMaxScroll: maxScrollSession,
      visitHistory: [currentRecord],
    };
    setStored(fresh);
    saveStored(fresh);
    pushActivity('reset', 'Cleared previous visit history');
  }, [sessionSeconds, maxScrollSession, viewedSections, pushActivity]);

  return {
    scrollPercent,
    maxScrollSession,
    sessionSeconds,
    visits: Math.max(1, stored.visits),
    totalSeconds: stored.totalSeconds,
    allTimeMaxScroll: Math.max(maxScrollSession, stored.allTimeMaxScroll),
    visitHistory: globalVisits || stored.visitHistory,
    localVisitHistory: stored.visitHistory,
    globalSyncEnabled: isGlobalSyncEnabled,
    loadingGlobal,
    refreshGlobalVisits,
    activityLog,
    viewedSections,
    trackedSections: TRACKED_SECTIONS,
    deviceInfo,
    resetAnalytics,
  };
}

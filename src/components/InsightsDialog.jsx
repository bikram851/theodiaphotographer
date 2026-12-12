import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Download, Globe, RefreshCw, Trash2, X } from 'lucide-react';
import { formatDuration, formatTimestamp } from '../hooks/useVisitorAnalytics';
import './InsightsDialog.css';

export default function InsightsDialog({ analytics, onClose, reducedMotion }) {
  const [tab, setTab] = useState('visits');
  const {
    scrollPercent,
    maxScrollSession,
    sessionSeconds,
    visits,
    totalSeconds,
    allTimeMaxScroll,
    visitHistory = [],
    globalSyncEnabled,
    loadingGlobal,
    refreshGlobalVisits,
    activityLog = [],
    resetAnalytics,
  } = analytics;

  useEffect(() => {
    if (globalSyncEnabled && refreshGlobalVisits) {
      refreshGlobalVisits();
    }
  }, [globalSyncEnabled, refreshGlobalVisits]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleExport = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      summary: {
        totalVisits: visits,
        totalTimeSeconds: totalSeconds,
        allTimeMaxScrollPercent: allTimeMaxScroll,
        currentSessionSeconds: sessionSeconds,
        currentSessionMaxScrollPercent: maxScrollSession,
      },
      visitHistory,
      currentSessionActivityLog: activityLog,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'odia-grapher-visitor-insights.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      className="insights-dialog-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="insights-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Website Visitor Insights & Recorded Activities"
        initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.97 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="insights-dialog__header">
          <div className="insights-dialog__title-wrap">
            <span className="insights-dialog__eyebrow">
              <Activity size={13} />
              <span>Recorded Website Activity</span>
            </span>
            <h2 className="insights-dialog__title">Visitor Insights &amp; Session History</h2>
          </div>

          <button
            type="button"
            className="insights-dialog__close"
            onClick={onClose}
            aria-label="Close insights dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="insights-dialog__body">
          <div className="insights-sync-banner">
            <span className="insights-sync-banner__status">
              <Globe size={14} />
              {globalSyncEnabled ? (
                <span>
                  <strong>Global Cross-Device Sync Active</strong> — Showing visits recorded from
                  all devices.
                </span>
              ) : (
                <span>
                  <strong>Local Browser Mode</strong> — Add <code>VITE_SUPABASE_URL</code> &amp;{' '}
                  <code>VITE_SUPABASE_ANON_KEY</code> secrets to record all devices globally.
                </span>
              )}
            </span>
            {globalSyncEnabled && (
              <button
                type="button"
                className="insights-dialog__btn"
                onClick={refreshGlobalVisits}
                disabled={loadingGlobal}
              >
                <RefreshCw size={13} />
                <span>{loadingGlobal ? 'Syncing…' : 'Refresh'}</span>
              </button>
            )}
          </div>

          <div className="insights-dialog__summary">
            <div className="insights-stat">
              <div className="insights-stat__label">
                {globalSyncEnabled ? 'Global Visits' : 'Total Visits'}
              </div>
              <div className="insights-stat__value">
                {globalSyncEnabled ? visitHistory.length : visits}
              </div>
            </div>
            <div className="insights-stat">
              <div className="insights-stat__label">Session / Total Time</div>
              <div className="insights-stat__value">
                {formatDuration(sessionSeconds)} · {formatDuration(totalSeconds)}
              </div>
            </div>
            <div className="insights-stat">
              <div className="insights-stat__label">Scroll Now / Max</div>
              <div className="insights-stat__value insights-stat__value--fiery">
                {scrollPercent}% · {maxScrollSession}%
              </div>
            </div>
            <div className="insights-stat">
              <div className="insights-stat__label">All-Time Best Scroll</div>
              <div className="insights-stat__value insights-stat__value--fiery">
                {allTimeMaxScroll}%
              </div>
            </div>
          </div>

          <div className="insights-dialog__tabs" role="tablist" aria-label="Insights views">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'visits'}
              className={`insights-dialog__tab ${
                tab === 'visits' ? 'insights-dialog__tab--active' : ''
              }`}
              onClick={() => setTab('visits')}
            >
              Recorded Visits ({visitHistory.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'activity'}
              className={`insights-dialog__tab ${
                tab === 'activity' ? 'insights-dialog__tab--active' : ''
              }`}
              onClick={() => setTab('activity')}
            >
              Activity Log ({activityLog.length})
            </button>
          </div>

          {tab === 'visits' ? (
            <div className="insights-dialog__list">
              {visitHistory.map((v) => (
                <div key={v.id} className="insights-visit-row">
                  <div>
                    <div className="insights-visit-row__id">
                      Visit #{v.visitNumber} · {formatTimestamp(v.startedAt)}
                    </div>
                    <div className="insights-visit-row__sub">
                      {v.device} · Source: {v.source}
                    </div>
                  </div>
                  <div className="insights-visit-row__metric">
                    Duration: <strong>{formatDuration(v.durationSeconds || 0)}</strong>
                  </div>
                  <div className="insights-visit-row__metric">
                    Max Scroll: <strong>{v.maxScroll || 0}%</strong>
                  </div>
                  <div className="insights-visit-row__sub">
                    Sections: {Array.isArray(v.sections) ? v.sections.length : 1}/7
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="insights-dialog__list">
              {activityLog.map((act) => (
                <div key={act.id} className="insights-activity-row">
                  <span>{act.detail}</span>
                  <span className="insights-activity-row__time">{formatTimestamp(act.time)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="insights-dialog__footer">
          <button type="button" className="insights-dialog__btn" onClick={handleExport}>
            <Download size={14} />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            className="insights-dialog__btn insights-dialog__btn--danger"
            onClick={resetAnalytics}
          >
            <Trash2 size={14} />
            <span>Clear History</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowUp, Clock } from 'lucide-react';
import { formatDuration } from '../hooks/useVisitorAnalytics';
import './ScrollToTop.css';

const RING_RADIUS = 25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollToTop({ reducedMotion, analytics, onOpenInsights }) {
  const { scrollPercent, maxScrollSession, sessionSeconds } = analytics;

  const showArrow = scrollPercent > 6;
  const dashOffset = RING_CIRCUMFERENCE * (1 - scrollPercent / 100);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="floating-dock" aria-label="Visitor Insights and Scroll Navigation">
      <div className="floating-dock__controls">
        <button
          type="button"
          className="insights-pill"
          onClick={onOpenInsights}
          aria-label="Open Insights dialog with all recorded website visits and activities"
        >
          <span className="insights-pill__dot" aria-hidden="true" />
          <Activity size={13} />
          <span>Insights</span>
          <span>·</span>
          <Clock size={12} />
          <span>{formatDuration(sessionSeconds)}</span>
          <span>·</span>
          <span style={{ color: 'var(--accent-fiery)', fontWeight: 600 }}>
            {maxScrollSession}%
          </span>
        </button>

        <AnimatePresence>
          {showArrow && (
            <motion.button
              type="button"
              className="scroll-top"
              onClick={handleScrollTop}
              aria-label={`Scroll back to top (${scrollPercent}% scrolled)`}
              initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <svg className="scroll-top__ring" viewBox="0 0 56 56" aria-hidden="true">
                <circle className="scroll-top__track" cx="28" cy="28" r={RING_RADIUS} />
                <circle
                  className="scroll-top__progress"
                  cx="28"
                  cy="28"
                  r={RING_RADIUS}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <span className="scroll-top__inner">
                <ArrowUp size={15} strokeWidth={2} />
                <span className="scroll-top__percent">{scrollPercent}%</span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

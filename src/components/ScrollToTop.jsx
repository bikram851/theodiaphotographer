import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowUp, Clock, X } from 'lucide-react';
import { formatDuration, useVisitorAnalytics } from '../hooks/useVisitorAnalytics';
import './ScrollToTop.css';

const RING_RADIUS = 25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollToTop({ reducedMotion }) {
  const [openDetails, setOpenDetails] = useState(false);
  const {
    scrollPercent,
    maxScrollSession,
    sessionSeconds,
    visits,
    totalSeconds,
    allTimeMaxScroll,
    viewedSections,
    trackedSections,
    deviceInfo,
    resetAnalytics,
  } = useVisitorAnalytics();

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
      <AnimatePresence>
        {openDetails && (
          <motion.aside
            className="insights-card"
            role="dialog"
            aria-label="Visitor Scroll and Duration Analytics"
            initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="insights-card__head">
              <span className="insights-card__title">
                <Activity size={13} />
                <span>Visitor Insights</span>
              </span>
              <button
                type="button"
                className="insights-card__close"
                onClick={() => setOpenDetails(false)}
                aria-label="Close visitor insights"
              >
                <X size={14} />
              </button>
            </div>

            <div className="insights-card__grid">
              <div className="insights-stat">
                <div className="insights-stat__label">Scroll Now / Max</div>
                <div className="insights-stat__value insights-stat__value--fiery">
                  {scrollPercent}% · {maxScrollSession}%
                </div>
              </div>
              <div className="insights-stat">
                <div className="insights-stat__label">Visit Duration</div>
                <div className="insights-stat__value">{formatDuration(sessionSeconds)}</div>
              </div>
              <div className="insights-stat">
                <div className="insights-stat__label">Total Visits</div>
                <div className="insights-stat__value">{visits}</div>
              </div>
              <div className="insights-stat">
                <div className="insights-stat__label">Total Time / Best</div>
                <div className="insights-stat__value">
                  {formatDuration(totalSeconds)} · {allTimeMaxScroll}%
                </div>
              </div>
            </div>

            <div className="insights-sections">
              <div className="insights-sections__label">
                Sections Explored ({viewedSections.length}/{trackedSections.length})
              </div>
              <div className="insights-sections__chips">
                {trackedSections.map((sec) => {
                  const seen = viewedSections.includes(sec.id);
                  return (
                    <span
                      key={sec.id}
                      className={`insights-chip ${seen ? 'insights-chip--seen' : ''}`}
                    >
                      {sec.label}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="insights-card__foot">
              <span>{deviceInfo}</span>
              <button type="button" className="insights-card__reset" onClick={resetAnalytics}>
                Reset
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="floating-dock__controls">
        <button
          type="button"
          className="insights-pill"
          onClick={() => setOpenDetails((prev) => !prev)}
          aria-expanded={openDetails}
          aria-label="View visitor scroll depth and visit duration details"
        >
          <span className="insights-pill__dot" aria-hidden="true" />
          <Clock size={13} />
          <span>{formatDuration(sessionSeconds)}</span>
          <span>·</span>
          <span style={{ color: 'var(--accent-fiery)', fontWeight: 600 }}>
            {maxScrollSession}% max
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

import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { formatDuration } from '../hooks/useVisitorAnalytics';
import './Footer.css';

export default function Footer({ reducedMotion, analytics, onOpenInsights }) {
  const {
    scrollPercent = 0,
    maxScrollSession = 0,
    sessionSeconds = 0,
    visits = 1,
    totalSeconds = 0,
    allTimeMaxScroll = 0,
    viewedSections = [],
    trackedSections = [],
    deviceInfo = '',
    resetAnalytics,
  } = analytics || {};

  return (
    <motion.footer
      className="footer"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="editorial-container">
        <div className="footer__grid">
          <div>
            <div className="footer__logo-frame">
              <img
                src="logo.png"
                alt="The Odia Photographer"
                className="footer__logo-img"
              />
            </div>
            <p className="footer__statement">
              Editorial, wedding, portrait, and cinematic storytelling photography crafted with
              quiet reverence for light, culture, and human truth.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Explore Odisha</h3>
            <ul className="footer__list">
              <li>
                <a href="#puri">Puri — Spiritual Coast</a>
              </li>
              <li>
                <a href="#bhubaneswar">Bhubaneswar — Temple City</a>
              </li>
              <li>
                <a href="#festivals">Festivals of Odisha</a>
              </li>
              <li>
                <a href="#portfolio">Photography Gallery</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__list">
              <li>
                <a
                  href="https://www.instagram.com/_the.odiagrapher_?avpt=MWc5Z2k3ZDd6YWpt"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer noopener">
                  Pinterest
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Studio</h3>
            <ul className="footer__list">
              <li>Bhubaneswar, Odisha, India</li>
              <li>
                <a href="mailto:hello@theodiaphotographer.com">hello@theodiaphotographer.com</a>
              </li>
              <li>
                <a href="#contact">Book a Consultation</a>
              </li>
            </ul>
          </div>
        </div>

        <section className="footer__insights" aria-label="Visitor Insights Summary">
          <div className="footer__insights-head">
            <span className="footer__insights-title">
              <Activity size={14} />
              <span>Live Visitor Insights</span>
            </span>
            <div className="footer__insights-meta">
              <span>{deviceInfo}</span>
              {onOpenInsights && (
                <button
                  type="button"
                  className="footer__insights-reset"
                  style={{
                    backgroundColor: 'var(--accent-fiery)',
                    borderColor: 'var(--accent-fiery)',
                    fontWeight: 600,
                  }}
                  onClick={onOpenInsights}
                >
                  Open Full Insights
                </button>
              )}
              {resetAnalytics && (
                <button
                  type="button"
                  className="footer__insights-reset"
                  onClick={resetAnalytics}
                >
                  Reset Stats
                </button>
              )}
            </div>
          </div>

          <div className="footer__insights-grid">
            <div className="footer__insight-box">
              <div className="footer__insight-label">Scroll Now / Session Max</div>
              <div className="footer__insight-val footer__insight-val--fiery">
                {scrollPercent}% · {maxScrollSession}%
              </div>
            </div>
            <div className="footer__insight-box">
              <div className="footer__insight-label">Current Visit Duration</div>
              <div className="footer__insight-val">{formatDuration(sessionSeconds)}</div>
            </div>
            <div className="footer__insight-box">
              <div className="footer__insight-label">Total Visits / Total Time</div>
              <div className="footer__insight-val">
                {visits} · {formatDuration(totalSeconds)}
              </div>
            </div>
            <div className="footer__insight-box">
              <div className="footer__insight-label">All-Time Best Scroll</div>
              <div className="footer__insight-val footer__insight-val--fiery">
                {allTimeMaxScroll}%
              </div>
            </div>
          </div>

          <div className="footer__insights-sections">
            <span>
              Sections Explored ({viewedSections.length}/{trackedSections.length}):
            </span>
            {trackedSections.map((sec) => {
              const seen = viewedSections.includes(sec.id);
              return (
                <span
                  key={sec.id}
                  className={`footer__insight-chip ${seen ? 'footer__insight-chip--seen' : ''}`}
                >
                  {sec.label}
                </span>
              );
            })}
          </div>
        </section>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} The Odia Photographer. All rights reserved.</span>
          <span>Crafted with stillness &amp; light.</span>
        </div>
      </div>
    </motion.footer>
  );
}

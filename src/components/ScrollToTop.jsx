import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import './ScrollToTop.css';

const RING_RADIUS = 25;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function ScrollToTop({ reducedMotion }) {
  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setPercent(Math.round(ratio * 100));
      setVisible(scrollTop > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const dashOffset = RING_CIRCUMFERENCE * (1 - percent / 100);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="scroll-top"
          onClick={handleClick}
          aria-label={`Scroll back to top (${percent}% scrolled)`}
          initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
            <span className="scroll-top__percent">{percent}%</span>
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

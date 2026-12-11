import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ResponsiveImage from './ResponsiveImage';
import './Lightbox.css';

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);
  const current = items[currentIndex];
  const total = items.length;

  const goPrev = () => onNavigate((currentIndex - 1 + total) % total);
  const goNext = () => onNavigate((currentIndex + 1) % total);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} full-screen preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="lightbox__bar">
        <span className="lightbox__counter">
          {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
          {current.category}
        </span>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={20} />
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={goPrev}
          aria-label="Previous photograph"
        >
          <ChevronLeft size={22} />
        </button>

        <motion.figure
          key={current.id}
          className="lightbox__figure"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <ResponsiveImage src={current.src} alt={current.title} sizes="92vw" priority />
        </motion.figure>

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={goNext}
          aria-label="Next photograph"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="lightbox__footer">
        <div>
          <h3 className="lightbox__title">{current.title}</h3>
          <p className="lightbox__caption">{current.caption}</p>
        </div>
        <div className="lightbox__specs">
          {current.location} · {current.camera}
        </div>
      </div>
    </motion.div>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Camera, MapPin } from 'lucide-react';
import { FESTIVALS_ARCHIVE, FESTIVALS_UPCOMING } from '../data/odishaData';
import ResponsiveImage from './ResponsiveImage';
import './FestivalsSection.css';

export default function FestivalsSection({ reducedMotion }) {
  const [view, setView] = useState('upcoming');

  return (
    <section id="festivals" className="festivals" aria-label="Festivals of Odisha">
      <div className="editorial-container">
        <div className="festivals__header">
          <div>
            <span className="eyebrow">Sacred Calendar &amp; Visual Archive</span>
            <h2 className="editorial-heading festivals__title">
              Festivals of <em>Odisha</em>
            </h2>
          </div>

          <div className="festivals__mode-tabs" role="tablist" aria-label="Festival view mode">
            <button
              type="button"
              role="tab"
              aria-selected={view === 'upcoming'}
              className={`festivals__mode-btn ${
                view === 'upcoming' ? 'festivals__mode-btn--active' : ''
              }`}
              onClick={() => setView('upcoming')}
            >
              <Calendar
                size={13}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
              />
              Upcoming Dates
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'archive'}
              className={`festivals__mode-btn ${
                view === 'archive' ? 'festivals__mode-btn--active' : ''
              }`}
              onClick={() => setView('archive')}
            >
              <Camera
                size={13}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
              />
              Historical Photo Gallery
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'upcoming' ? (
            <motion.div
              key="upcoming"
              className="festivals__upcoming-grid"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {FESTIVALS_UPCOMING.map((fest) => (
                <article key={fest.id} className="festivals__upcoming-card">
                  <div className="festivals__date-pill">
                    <Calendar size={12} />
                    <span>{fest.upcomingDate}</span>
                  </div>
                  <div className="bbsr__sub">{fest.tag}</div>
                  <h3 className="bbsr__card-title">{fest.name}</h3>
                  <p className="bbsr__card-desc">{fest.description}</p>
                  <div className="bbsr__loc">
                    <MapPin
                      size={12}
                      style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }}
                    />
                    {fest.location}
                  </div>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="archive"
              className="festivals__archive-grid"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
            >
              {FESTIVALS_ARCHIVE.map((item) => (
                <article key={item.id} className="festivals__archive-card">
                  <div className="festivals__archive-media">
                    <ResponsiveImage
                      src={item.src}
                      alt={`${item.name} — ${item.location}`}
                      sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    />
                  </div>
                  <div className="bbsr__sub">{item.season}</div>
                  <h3 className="bbsr__card-title">{item.name}</h3>
                  <p className="bbsr__card-desc">{item.story}</p>
                  <div className="bbsr__loc">{item.location}</div>
                </article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

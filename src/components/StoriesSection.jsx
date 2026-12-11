import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { FEATURED_STORIES } from '../data/stories';
import ResponsiveImage from './ResponsiveImage';
import './StoriesSection.css';

export default function StoriesSection({ reducedMotion }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openStory, setOpenStory] = useState(null);
  const story = FEATURED_STORIES[activeIndex];

  return (
    <section id="stories" className="stories" aria-label="Featured Photography Stories">
      <div className="editorial-container">
        <div className="stories__header">
          <div>
            <span className="eyebrow">Featured Stories</span>
            <h2 className="editorial-heading stories__title">
              Visual <em>Monographs</em>
            </h2>
          </div>

          <div className="stories__tabs" role="tablist" aria-label="Select a featured story">
            {FEATURED_STORIES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`stories__tab ${idx === activeIndex ? 'stories__tab--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                {item.chapter}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={story.id}
            className="stories__stage"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="stories__cover">
              <ResponsiveImage
                src={story.coverSrc}
                alt={story.title}
                sizes="(max-width: 960px) 100vw, 60vw"
              />
            </div>

            <div>
              <div className="stories__meta">
                {story.chapter} · {story.location} · {story.year}
              </div>
              <h3 className="stories__story-title">{story.title}</h3>
              <p className="stories__subtitle">{story.subtitle}</p>
              <p className="stories__excerpt">{story.excerpt}</p>
              <button
                type="button"
                className="stories__read-btn"
                onClick={() => setOpenStory(story)}
              >
                <span>Read Visual Essay</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {openStory && (
          <motion.div
            className="story-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenStory(null)}
          >
            <motion.div
              className="story-modal"
              role="dialog"
              aria-modal="true"
              aria-label={openStory.title}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="story-modal__close"
                onClick={() => setOpenStory(null)}
                aria-label="Close story"
              >
                <X size={18} />
              </button>

              <span className="eyebrow">
                {openStory.chapter} · {openStory.location}
              </span>
              <h3
                className="editorial-heading"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', marginTop: '0.6rem' }}
              >
                {openStory.title}
              </h3>

              <div className="story-modal__body">
                {openStory.narrative.map((para, i) => (
                  <p key={i} style={{ margin: 0 }}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="story-modal__gallery">
                {openStory.gallery.map((src, i) => (
                  <div key={i} className="story-modal__gallery-item">
                    <ResponsiveImage
                      src={src}
                      alt={`${openStory.title} frame ${i + 1}`}
                      sizes="(max-width: 640px) 100vw, 300px"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolio';
import ResponsiveImage from './ResponsiveImage';
import Lightbox from './Lightbox';
import './PortfolioSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioSection({ reducedMotion }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const sectionRef = useRef(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.portfolio__image-wrap').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.7 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory, reducedMotion]);

  return (
    <section id="portfolio" ref={sectionRef} className="portfolio" aria-label="Photography Portfolio">
      <div className="editorial-container">
        <div className="portfolio__top">
          <div>
            <span className="eyebrow">Selected Works</span>
            <h2 className="editorial-heading portfolio__title">
              Curated <em>Portfolio</em>
            </h2>
          </div>
          <p className="portfolio__intro">
            Every photograph is composed with patience—honoring natural light, cultural nuance, and
            quiet human emotion across six signature disciplines.
          </p>
        </div>

        <div className="portfolio__filters" role="tablist" aria-label="Portfolio categories">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`portfolio__filter-btn ${active ? 'portfolio__filter-btn--active' : ''}`}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout={!reducedMotion} className="portfolio__grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`portfolio__card portfolio__card--${item.size}`}
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open ${item.title} in full-screen lightbox`}
              >
                <div className="portfolio__image-wrap">
                  <ResponsiveImage
                    src={item.src}
                    alt={`${item.title} — ${item.category} photography in ${item.location}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 45vw"
                  />
                  <span className="portfolio__badge">{item.category}</span>
                </div>
                <div className="portfolio__meta">
                  <h3 className="portfolio__card-title">
                    <span className="portfolio__card-index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.title}</span>
                  </h3>
                  <span className="portfolio__card-place">{item.location}</span>
                </div>
                {item.caption && <p className="portfolio__card-desc">{item.caption}</p>}
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && filteredItems[lightboxIndex] && (
          <Lightbox
            items={filteredItems}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

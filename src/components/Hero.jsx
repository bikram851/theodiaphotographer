import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { HERO_SLIDES } from '../data/odishaData';
import ResponsiveImage from './ResponsiveImage';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

function SplitLine({ text, accent = false }) {
  return (
    <span style={accent ? { fontWeight: 400, color: 'var(--accent-fiery)' } : undefined}>
      {text.split('').map((char, index) => (
        <span className="hero__char-wrap" key={`${text}-${index}`}>
          <span className="hero__char">{char === ' ' ? '\u00A0' : char}</span>
        </span>
      ))}
    </span>
  );
}

export default function Hero({ reducedMotion }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);

  const activeSlide = HERO_SLIDES[slideIndex];

  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero__char', {
        yPercent: 115,
        opacity: 0,
        duration: 1.05,
        stagger: 0.02,
        ease: 'power4.out',
        delay: 0.15,
      });

      gsap.from('.hero__fade', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.4,
      });

      const isCoarse = window.matchMedia('(pointer: coarse)').matches;
      if (!isCoarse && mediaRef.current) {
        gsap.to(mediaRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="hero" ref={sectionRef} className="hero" aria-label="Discover Odisha">
      <div className="hero__media" ref={mediaRef}>
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            className="hero__slide"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <ResponsiveImage src={activeSlide.src} alt={activeSlide.alt} sizes="100vw" priority />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="editorial-container hero__content">
        <div className="hero__grid">
          <div>
            <span className="eyebrow hero__fade">{activeSlide.tag}</span>
            <h1 className="hero__title">
              <SplitLine text="Discover the" />
              <br />
              <SplitLine text="Soul of " />
              <SplitLine text="Odisha" accent />
              <span className="hero__title-sub hero__fade">
                by the lens of <span className="hero__title-brand">The ODIA GRAPHER</span>
              </span>
            </h1>
            <p className="hero__slide-caption hero__fade">{activeSlide.caption}</p>
          </div>

          <div className="hero__aside hero__fade">
            <p className="hero__lead">
              Where spirituality meets heritage, culture meets celebration, and every journey
              becomes a beautiful memory.
            </p>
            <div className="hero__actions">
              <a href="#puri" className="hero__cta">
                <span>Explore Destinations</span>
                <ArrowDownRight size={16} />
              </a>
              <a href="#festivals" className="hero__cta hero__cta--ghost">
                <Compass size={15} />
                <span>Festivals &amp; Culture</span>
              </a>
            </div>

            <div className="hero__slider-controls" aria-label="Hero slide controls">
              <button
                type="button"
                className="hero__slider-btn"
                onClick={() =>
                  setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous hero photograph"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="hero__dots" role="tablist" aria-label="Select hero slide">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={`Show ${slide.caption}`}
                    className={`hero__dot ${idx === slideIndex ? 'hero__dot--active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="hero__slider-btn"
                onClick={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next hero photograph"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <a href="#puri" className="hero__scroll" aria-label="Scroll to Puri destination">
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}

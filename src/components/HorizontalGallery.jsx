import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ResponsiveImage from './ResponsiveImage';
import './HorizontalGallery.css';

gsap.registerPlugin(ScrollTrigger);

const SIGNATURE_FRAMES = [
  {
    id: 'sig-1',
    title: 'Marigold Dusk',
    place: 'Bhubaneswar',
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a',
  },
  {
    id: 'sig-2',
    title: 'Chiaroscuro Silk',
    place: 'Sambalpur',
    src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae',
  },
  {
    id: 'sig-3',
    title: 'Coastal Vows',
    place: 'Puri',
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc',
  },
  {
    id: 'sig-4',
    title: 'Courtyard Stillness',
    place: 'Cuttack',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
  },
  {
    id: 'sig-5',
    title: 'Monsoon Ridges',
    place: 'Koraput',
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b',
  },
  {
    id: 'sig-6',
    title: 'Sandstone & Ivory',
    place: 'Jaipur',
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b',
  },
];

export default function HorizontalGallery({ reducedMotion }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 960px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 18%',
          end: () => `+=${getDistance() * 0.9}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="moving-frame"
      ref={sectionRef}
      className="h-gallery"
      aria-label="Signature Moments Horizontal Gallery"
    >
      <div className="editorial-container h-gallery__header">
        <div>
          <span className="eyebrow">The Moving Frame</span>
          <h2 className="editorial-heading h-gallery__title">
            Fleeting gestures, <em>preserved</em>
          </h2>
        </div>
        <p className="h-gallery__note">
          A curated ribbon of unscripted light—bridging intimate ceremonies, handloom editorials,
          and quiet landscapes.
        </p>
      </div>

      <div className="h-gallery__viewport">
        <div className="h-gallery__track" ref={trackRef}>
          {SIGNATURE_FRAMES.map((frame) => (
            <article key={frame.id} className="h-gallery__slide">
              <div className="h-gallery__frame">
                <ResponsiveImage
                  src={frame.src}
                  alt={`${frame.title} in ${frame.place}`}
                  sizes="(max-width: 960px) 70vw, 30vw"
                />
              </div>
              <div className="h-gallery__meta">
                <span className="h-gallery__caption">{frame.title}</span>
                <span>{frame.place}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

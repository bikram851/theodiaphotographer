import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ResponsiveImage from './ResponsiveImage';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 8, suffix: '+', label: 'Years Crafting Stories' },
  { value: 180, suffix: '+', label: 'Weddings & Editorials' },
  { value: 14, suffix: '', label: 'Cities & Landscapes' },
];

export default function AboutSection({ reducedMotion }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__portrait',
        { clipPath: 'inset(12% 0% 12% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about__portrait',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.from('.about__reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about__content',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.utils.toArray('.about__stat-value').forEach((node) => {
        const target = Number(node.dataset.target || 0);
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = Math.round(counter.val).toString();
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="about" ref={sectionRef} className="about" aria-label="About the Photographer">
      <div className="editorial-container">
        <div className="about__grid">
          <div className="about__portrait-wrap">
            <div className="about__portrait">
              <ResponsiveImage
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
                alt="Portrait of The Odia Photographer in natural light"
                sizes="(max-width: 960px) 100vw, 45vw"
              />
            </div>
            <div className="about__portrait-caption">
              <span>Bhubaneswar, Odisha</span>
              <span>Est. 2018</span>
            </div>
          </div>

          <div className="about__content">
            <span className="eyebrow about__reveal">The Visionary</span>
            <h2 className="editorial-heading about__title about__reveal">
              Rooted in Odisha, <em>framed for the world</em>
            </h2>

            <div className="about__copy about__reveal">
              <p>
                Born along the cultural corridors of coastal Odisha, The Odia Photographer is a
                boutique visual studio dedicated to unhurried, deeply human storytelling.
              </p>
              <p>
                Whether documenting a three-day heritage wedding, an intimate pre-wedding dawn at
                Chilika, or a high-contrast fashion editorial, our approach favors quiet
                observation, painterly light, and honest emotion over fleeting trends.
              </p>
            </div>

            <blockquote className="about__philosophy about__reveal">
              “A photograph should not merely show how a moment looked—it should return you to how
              the air felt.”
            </blockquote>

            <div className="about__stats about__reveal">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="about__stat-num">
                    <span className="about__stat-value" data-target={stat.value}>
                      {reducedMotion ? stat.value : 0}
                    </span>
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="about__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PURI_HIGHLIGHTS } from '../data/odishaData';
import ResponsiveImage from './ResponsiveImage';
import './PuriSection.css';

export default function PuriSection({ reducedMotion }) {
  return (
    <section id="puri" className="puri" aria-label="Puri — The Spiritual Destination">
      <div className="editorial-container">
        <div className="puri__header">
          <div>
            <span className="eyebrow">Sacred Coast · Mahodadhi</span>
            <h2 className="editorial-heading puri__title">
              Puri — <em>The Spiritual Destination</em>
            </h2>
          </div>
          <p className="puri__lead">
            From the soaring 12th-century Shri Jagannath Temple and Grand Road (Bada Danda) to
            sunlit Blue Flag shores at Golden Beach and Swargadwar.
          </p>
        </div>

        <div className="puri__grid">
          {PURI_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              className="puri__card"
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="puri__media">
                <ResponsiveImage
                  src={item.src}
                  alt={`${item.title} in ${item.location}`}
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </div>
              <div className="puri__meta">
                <span>{item.category}</span>
                <span>
                  <MapPin
                    size={12}
                    style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }}
                  />
                  {item.location}
                </span>
              </div>
              <h3 className="puri__card-title">{item.title}</h3>
              <p className="puri__card-desc">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

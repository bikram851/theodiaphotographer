import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { BHUBANESWAR_HIGHLIGHTS } from '../data/odishaData';
import ResponsiveImage from './ResponsiveImage';
import './BhubaneswarSection.css';

export default function BhubaneswarSection({ reducedMotion }) {
  return (
    <section
      id="bhubaneswar"
      className="bhubaneswar"
      aria-label="Bhubaneswar — The Temple City"
    >
      <div className="editorial-container">
        <div className="bbsr__header">
          <div>
            <span className="eyebrow">Ekamra Kshetra · The Temple City</span>
            <h2 className="editorial-heading bbsr__title">
              Bhubaneswar – A City Where <em>Heritage Meets Modern Life.</em>
            </h2>
          </div>
          <p className="bbsr__lead">
            Millennia-old sandstone spires of Lingaraj, Mukteswar, and Rajarani standing alongside
            Dhauli’s Peace Pagoda, ancient rock-cut caves, and luminous modern boulevards.
          </p>
        </div>

        <div className="bbsr__grid">
          {BHUBANESWAR_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              className="bbsr__card"
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bbsr__media">
                <ResponsiveImage
                  src={item.src}
                  alt={`${item.title} in ${item.location}`}
                  sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                />
              </div>
              <div className="bbsr__sub">{item.subtitle}</div>
              <h3 className="bbsr__card-title">{item.title}</h3>
              <p className="bbsr__card-desc">{item.description}</p>
              <div className="bbsr__loc">
                <MapPin
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-1px', marginRight: '5px' }}
                />
                {item.location}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

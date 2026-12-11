import { motion } from 'framer-motion';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { AWARDS_COLLECTION } from '../data/awards';
import ResponsiveImage from './ResponsiveImage';
import './AwardsSection.css';

export default function AwardsSection({ reducedMotion }) {
  const featured = AWARDS_COLLECTION.find((a) => a.featured) || AWARDS_COLLECTION[0];
  const rest = AWARDS_COLLECTION.filter((a) => a.id !== featured?.id);

  return (
    <section id="awards" className="awards" aria-label="Awards and Recognition">
      <div className="editorial-container">
        <div className="awards__header">
          <div>
            <span className="eyebrow">Accolades &amp; Press</span>
            <h2 className="editorial-heading awards__title">
              Awards &amp; <em>Recognition</em>
            </h2>
          </div>
          <p className="awards__lead">
            Verified laurels, exhibition citations, and official editorial publications honoring
            authentic craft.
          </p>
        </div>

        {AWARDS_COLLECTION.length > 0 ? (
          <>
            {featured && (
              <motion.article
                className="awards__featured"
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
              >
                <div className="awards__featured-img">
                  <ResponsiveImage src={featured.image} alt={featured.title} sizes="45vw" />
                </div>
                <div>
                  <div className="awards__meta">
                    <span>Featured · {featured.badgeType}</span>
                    <span>
                      {featured.category} · {featured.year}
                    </span>
                  </div>
                  <h3
                    className="editorial-heading"
                    style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', marginBottom: '0.6rem' }}
                  >
                    {featured.title}
                  </h3>
                  <p className="awards__org">{featured.organization}</p>
                  {featured.summary && (
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                      {featured.summary}
                    </p>
                  )}
                  <a
                    href={featured.officialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="awards__link"
                  >
                    <span>Official Recognition Page</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.article>
            )}

            {rest.length > 0 && (
              <div className="awards__grid">
                {rest.map((award, index) => (
                  <motion.a
                    key={award.id}
                    href={award.officialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="awards__card"
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <div>
                      {award.image && (
                        <div className="awards__card-media">
                          <ResponsiveImage src={award.image} alt={award.title} sizes="33vw" />
                        </div>
                      )}
                      <div className="awards__meta">
                        <span>{award.category}</span>
                        <span>{award.year}</span>
                      </div>
                      <h3 className="awards__card-title">{award.title}</h3>
                      <p className="awards__org">{award.organization}</p>
                    </div>
                    <span className="awards__link">
                      <span>View Citation</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </motion.a>
                ))}
              </div>
            )}
          </>
        ) : (
          <motion.div
            className="awards__archive"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <div className="awards__archive-icon" aria-hidden="true">
                <Award size={22} />
              </div>
              <h3 className="awards__archive-title">Verified Recognition Archive</h3>
              <p className="awards__archive-copy">
                We believe credibility is built strictly on truth. Official certificates, festival
                laurels, trophies, and editorial press links are published here only with verified
                citations—never fabricated accolades.
              </p>
            </div>

            <div className="awards__pillars">
              <div className="awards__pillar">
                <span>
                  <ShieldCheck
                    size={15}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '8px' }}
                  />
                  Trophies &amp; Festival Laurels
                </span>
                <span>Verified Registry</span>
              </div>
              <div className="awards__pillar">
                <span>
                  <ShieldCheck
                    size={15}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '8px' }}
                  />
                  Official Certificates &amp; Badges
                </span>
                <span>Citation Linked</span>
              </div>
              <div className="awards__pillar">
                <span>
                  <ShieldCheck
                    size={15}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: '8px' }}
                  />
                  Editorial Press Features
                </span>
                <span>Direct Archive</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../data/instagram';
import { fetchInstagramFeed } from '../services/instagram';
import ResponsiveImage from './ResponsiveImage';
import './InstagramSection.css';

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function InstagramSection({ reducedMotion }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    let active = true;
    fetchInstagramFeed(6).then(({ posts: fetched }) => {
      if (active) setPosts(fetched);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="instagram" className="instagram" aria-label="Instagram Journal">
      <div className="editorial-container">
        <div className="instagram__header">
          <div>
            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noreferrer noopener"
              className="eyebrow"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
            >
              <InstagramIcon size={15} />
              <span>Follow Our Journey · {INSTAGRAM_PROFILE.handle}</span>
            </a>
            <h2 className="editorial-heading instagram__title">
              Stories Beyond <em>the Frame.</em>
            </h2>
            <p className="instagram__subtitle">
              Latest Instagram posts, travel reels, and visual highlights from Puri, Bhubaneswar,
              and coastal Odisha.
            </p>
          </div>

          <a
            href={INSTAGRAM_PROFILE.url}
            target="_blank"
            rel="noreferrer noopener"
            className="instagram__cta"
          >
            <InstagramIcon size={16} />
            <span>Follow on Instagram</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="instagram__grid">
          {posts.map((post, idx) => (
            <motion.a
              key={post.id}
              href={post.permalink}
              target="_blank"
              rel="noreferrer noopener"
              className="instagram__item"
              aria-label={`View Instagram post: ${post.caption}`}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
            >
              <ResponsiveImage
                src={post.mediaUrl}
                alt={post.caption}
                sizes="(max-width: 640px) 72vw, (max-width: 960px) 42vw, 18vw"
              />
              <div className="instagram__overlay" aria-hidden="true">
                <InstagramIcon size={22} />
                <span className="instagram__overlay-text">View Post</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

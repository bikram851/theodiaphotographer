import { motion } from 'framer-motion';
import './Footer.css';

export default function Footer({ reducedMotion }) {
  return (
    <motion.footer
      className="footer"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="editorial-container">
        <div className="footer__grid">
          <div>
            <div className="footer__logo-frame">
              <img
                src="/logo.png"
                alt="The Odia Photographer"
                className="footer__logo-img"
              />
            </div>
            <p className="footer__statement">
              Editorial, wedding, portrait, and cinematic storytelling photography crafted with
              quiet reverence for light, culture, and human truth.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Explore Odisha</h3>
            <ul className="footer__list">
              <li>
                <a href="#puri">Puri — Spiritual Coast</a>
              </li>
              <li>
                <a href="#bhubaneswar">Bhubaneswar — Temple City</a>
              </li>
              <li>
                <a href="#festivals">Festivals of Odisha</a>
              </li>
              <li>
                <a href="#portfolio">Photography Gallery</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Connect</h3>
            <ul className="footer__list">
              <li>
                <a
                  href="https://www.instagram.com/_the.odiagrapher_?avpt=MWc5Z2k3ZDd6YWpt"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.pinterest.com/" target="_blank" rel="noreferrer noopener">
                  Pinterest
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Studio</h3>
            <ul className="footer__list">
              <li>Bhubaneswar, Odisha, India</li>
              <li>
                <a href="mailto:hello@theodiaphotographer.com">hello@theodiaphotographer.com</a>
              </li>
              <li>
                <a href="#contact">Book a Consultation</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} The Odia Photographer. All rights reserved.</span>
          <span>Crafted with stillness &amp; light.</span>
        </div>
      </div>
    </motion.footer>
  );
}

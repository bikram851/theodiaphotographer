import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Puri', href: '#puri' },
  { label: 'Bhubaneswar', href: '#bhubaneswar' },
  { label: 'Festivals', href: '#festivals' },
  { label: 'Gallery', href: '#portfolio' },
  { label: 'Journal', href: '#instagram' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${
          menuOpen ? 'navbar--menu-open' : ''
        }`}
      >
        <a href="#hero" className="navbar__brand" aria-label="The Odia Photographer Home">
          <span className="navbar__logo-frame">
            <img
              src="/logo.png"
              alt="The Odia Photographer"
              className="navbar__logo-img"
            />
          </span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="navbar__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="navbar__cta">
          Plan Journey
        </a>

        <button
          type="button"
          className="navbar__menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-drawer__top">
              <span className="mobile-drawer__label">Navigation</span>
              <button
                type="button"
                className="mobile-drawer__close"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.75} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation">
              <ul className="mobile-drawer__list">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    className="mobile-drawer__item"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={item.href}
                      className="mobile-drawer__link"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="mobile-drawer__index">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="mobile-drawer__text">{item.label}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mobile-drawer__footer">
              <span>Bhubaneswar · Puri · Worldwide</span>
              <a href="mailto:hello@theodiaphotographer.com">hello@theodiaphotographer.com</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import vorenxMonogram from '../assets/vorenx-monogram.svg';
import arrowGold from '../assets/arrow-gold.svg';
import { NAV_ITEMS } from '../data/studioData';
import ActionButton from './ActionButton';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const isRouteActive = (itemId) => {
    if (itemId === 'home') return location.pathname === '/';
    if (itemId === 'work') return location.pathname === '/work';
    if (itemId === 'contact') {
      return location.pathname === '/contact' || location.pathname === '/enquiry-sent';
    }
    return false;
  };

  const handleNavClick = (item) => {
    setMenuOpen(false);

    if (item.sectionId) {
      if (location.pathname === '/') {
        const target = document.getElementById(item.sectionId);
        if (target) {
          target.scrollIntoView({
            behavior: shouldReduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      } else {
        navigate('/', { state: { scrollTo: item.sectionId } });
      }
      return;
    }

    navigate(item.to);
  };

  return (
    <header className="site-header" data-name="Header">
      <Link to="/" className="wordmark" onClick={() => setMenuOpen(false)} aria-label="Vorénx Studio Home">
        <img src={vorenxMonogram} alt="" className="wordmark__monogram" />
        <span className="wordmark__text">
          <span className="wordmark__title">V O R É N X</span>
          <span className="wordmark__subtitle">S T U D I O</span>
        </span>
      </Link>

      <nav className="primary-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => {
          const active = isRouteActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item)}
              className={`primary-nav__link ${active ? 'primary-nav__link--active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="header-actions">
        <ActionButton
          to="/contact"
          variant="gold"
          size="arrow"
          icon={arrowGold}
          className="header-cta-desktop"
        >
          Let&apos;s Talk
        </ActionButton>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mobile-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0, 0, 0.2, 1] }}
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`mobile-drawer__link ${active ? 'mobile-drawer__link--active' : ''}`}
                >
                  {item.label}
                </button>
              );
            })}
            <ActionButton
              to="/contact"
              variant="gold"
              size="arrow"
              icon={arrowGold}
              onClick={() => setMenuOpen(false)}
              className="mobile-drawer__cta"
            >
              Let&apos;s Talk
            </ActionButton>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

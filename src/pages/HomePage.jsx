import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import studioArtwork from '../assets/studio-artwork.png';
import arrowGold from '../assets/arrow-gold.svg';
import arrowBlue from '../assets/arrow-blue.svg';
import arrowGoldSm from '../assets/arrow-gold-sm.svg';
import { PROCESS_STEPS, PRICING_PACKAGES, SERVICES } from '../data/studioData';
import ActionButton from '../components/ActionButton';
import ServiceCard from '../components/ServiceCard';
import ProcessStep from '../components/ProcessStep';
import PricingCard from '../components/PricingCard';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';
import './HomePage.css';

export default function HomePage() {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const timer = setTimeout(() => {
        scrollToSection(targetId);
      }, 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.state]);

  return (
    <PageTransition>
      <main className="home-main">
        {/* Hero */}
        <section className="hero-section" data-name="Hero">
          <div className="hero-message">
            <p className="eyebrow eyebrow--light">DESIGN · BRAND · GROW</p>
            <h1 className="hero-title">
              <span className="hero-title__brand">VORÉNX</span>
              <span className="hero-title__line">Design That</span>
              <span className="hero-title__line">
                Feels <span className="accent-blue">Alive</span>.
              </span>
            </h1>
            <div className="hero-subtitle">
              <p>A creative studio crafting bold brands,</p>
              <p>breathtaking designs and unforgettable experiences.</p>
            </div>
            <ActionButton to="/work" variant="gold" size="arrow" icon={arrowGold}>
              Explore Our Work
            </ActionButton>
          </div>

          <div className="artwork-crop artwork-crop--hero hero-artwork">
            <img src={studioArtwork} alt="Vorénx luminous creative studio artwork" />
          </div>
        </section>

        {/* Our services */}
        <section id="services" className="services-section" data-name="Our services">
          <div className="services-intro">
            <p className="eyebrow">OUR SERVICES</p>
            <h2 className="services-heading">
              End-to-End
              <br />
              Creative <span className="accent-blue">Solutions</span>.
            </h2>
            <ActionButton
              onClick={() => scrollToSection('pricing')}
              variant="blue-muted"
              size="arrow"
              icon={arrowBlue}
            >
              View All Services
            </ActionButton>
          </div>

          <div className="cards-grid-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </section>

        {/* Selected work */}
        <section className="selected-work-section" data-name="Selected work">
          <div className="selected-work-intro">
            <p className="eyebrow">SELECTED WORK</p>
            <h2 className="section-heading-28">
              Ideas into
              <br />
              <span className="accent-blue">Impact.</span>
            </h2>
            <p className="section-body-12">A glimpse of our creative journey so far.</p>
            <ActionButton
              to="/work"
              variant="gold"
              size="arrow-regular"
              icon={arrowGoldSm}
            >
              View Portfolio
            </ActionButton>
          </div>

          <Link
            to="/work"
            className="selected-work-gallery"
            aria-label="Open portfolio showcase"
          >
            <div className="artwork-crop artwork-crop--gallery selected-work-gallery__crop">
              <img
                src={studioArtwork}
                alt="Packaging showcase featuring Naoki Japan, Breakfast Galaxy, and Crunchy Morning"
              />
            </div>
          </Link>
        </section>

        {/* About Vorénx */}
        <section id="about" className="about-section" data-name="About Vorénx">
          <div className="about-intro">
            <p className="eyebrow">ABOUT VORÉNX</p>
            <h2 className="section-heading-28">
              A Creative Studio
              <br />
              for <span className="accent-blue">Bold</span> Ideas.
            </h2>
            <p className="section-body-12">
              We&rsquo;re a passionate team of designers, thinkers and creators &mdash; turning
              ideas into timeless designs.
            </p>
            <ActionButton
              onClick={() => scrollToSection('process')}
              variant="gold"
              size="arrow-regular"
              icon={arrowGoldSm}
            >
              Know More
            </ActionButton>
          </div>

          <div className="artwork-crop artwork-crop--monogram about-artwork">
            <img src={studioArtwork} alt="Flowing Vorénx studio monogram artwork" />
          </div>
        </section>

        {/* Our process */}
        <section id="process" className="process-section" data-name="Our process">
          <div className="process-intro">
            <p className="eyebrow">OUR PROCESS</p>
            <h2 className="process-heading">
              From Concept
              <br />
              to <span className="accent-blue">Creation.</span>
            </h2>
          </div>

          <div className="process-steps">
            {PROCESS_STEPS.map((step) => (
              <ProcessStep key={step.id} step={step} />
            ))}
          </div>
        </section>

        {/* Packages and pricing */}
        <section id="pricing" className="pricing-section" data-name="Packages and pricing">
          <p className="eyebrow">PACKAGES &amp; PRICING</p>
          <h2 className="pricing-heading">Choose Your Creative Partner</h2>

          <div className="pricing-grid">
            {PRICING_PACKAGES.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        {/* Contact banner */}
        <ContactBanner />
      </main>
    </PageTransition>
  );
}

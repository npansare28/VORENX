import arrowPricing from '../assets/arrow-pricing.svg';
import ActionButton from './ActionButton';
import './ContactBanner.css';

export default function ContactBanner() {
  return (
    <section className="contact-banner-section" data-name="Contact banner">
      <div className="contact-banner">
        <div className="contact-banner__copy">
          <h2 className="contact-banner__heading">
            Let&rsquo;s Create Something <span className="accent-blue">Together.</span>
          </h2>
          <p className="contact-banner__subtext">
            Have a project in mind? We&rsquo;d love to hear from you.
          </p>
        </div>
        <ActionButton to="/contact" variant="gold" size="arrow-compact" icon={arrowPricing}>
          Get in Touch
        </ActionButton>
      </div>
    </section>
  );
}

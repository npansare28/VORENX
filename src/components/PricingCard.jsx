import { useNavigate } from 'react-router-dom';
import checkBlue from '../assets/check-blue.svg';
import checkGold from '../assets/check-gold.svg';
import arrowPricing from '../assets/arrow-pricing.svg';
import ActionButton from './ActionButton';
import './PricingCard.css';

export default function PricingCard({ pkg }) {
  const navigate = useNavigate();
  const checkIcon = pkg.popular ? checkGold : checkBlue;

  const handleSelectPackage = () => {
    navigate('/contact', {
      state: {
        selectedPackage: `${pkg.name} (${pkg.price}${pkg.period})`,
      },
    });
  };

  return (
    <article className={`pricing-card ${pkg.popular ? 'pricing-card--popular' : ''}`}>
      {pkg.popular ? <span className="pricing-card__badge">+ Most Popular</span> : null}

      <h3 className="pricing-card__name">{pkg.name}</h3>

      <div className="pricing-card__benefits">
        {pkg.benefits.map((lines, index) => (
          <div key={index} className="pricing-card__benefit">
            <img src={checkIcon} alt="" aria-hidden="true" className="pricing-card__check" />
            <div className="pricing-card__benefit-text">
              {lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pricing-card__price-row">
        <span className="pricing-card__price">{pkg.price}</span>
        <span className="pricing-card__period">{pkg.period}</span>
      </div>

      <ActionButton
        onClick={handleSelectPackage}
        variant={pkg.popular ? 'gold' : 'blue-bright'}
        size="arrow-compact"
        icon={arrowPricing}
      >
        Get Started
      </ActionButton>
    </article>
  );
}

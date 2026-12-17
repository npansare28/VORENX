import { Link } from 'react-router-dom';
import './ServiceCard.css';

export default function ServiceCard({ service }) {
  return (
    <Link
      to="/contact"
      state={{ selectedService: service.serviceChoice }}
      className="service-card"
    >
      <img src={service.icon} alt="" aria-hidden="true" className="service-card__icon" />
      <p className="service-card__title">{service.title}</p>
      <div className="service-card__desc">
        {service.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </Link>
  );
}

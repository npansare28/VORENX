import './ProcessStep.css';

export default function ProcessStep({ step }) {
  return (
    <div className="process-step">
      <div className="process-step__symbol">
        <img src={step.icon} alt="" aria-hidden="true" className="process-step__icon" />
      </div>
      <p className="process-step__title">{step.title}</p>
      <p className="process-step__desc">{step.description}</p>
    </div>
  );
}

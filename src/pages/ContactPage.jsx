import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import studioArtwork from '../assets/studio-artwork.png';
import { SERVICE_CHOICES } from '../data/studioData';
import { submitProjectEnquiry } from '../services/enquiryService';
import ActionButton from '../components/ActionButton';
import PageTransition from '../components/PageTransition';
import './ContactPage.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const initialService = SERVICE_CHOICES.includes(location.state?.selectedService)
    ? location.state.selectedService
    : 'Web Design';
  const initialDetails = location.state?.selectedPackage
    ? `Interested in ${location.state.selectedPackage}. `
    : '';

  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    service: initialService,
    details: initialDetails,
  });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!values.service) {
      nextErrors.service = 'Please select a service.';
    }

    if (!values.details.trim()) {
      nextErrors.details = 'Please tell us a little about your project.';
    } else if (values.details.trim().length < 10) {
      nextErrors.details = 'Please include at least 10 characters of project details.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      await submitProjectEnquiry({
        name: formValues.name.trim(),
        email: formValues.email.trim(),
        service: formValues.service,
        details: formValues.details.trim(),
      });
      navigate('/enquiry-sent', {
        state: {
          submitted: true,
          name: formValues.name.trim(),
          service: formValues.service,
        },
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to send your enquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <main className="contact-main" data-name="Project enquiry">
        <div className="contact-layout">
          <div className="contact-intro">
            <p className="eyebrow eyebrow--lg">LET&rsquo;S TALK</p>
            <h1 className="contact-heading">
              Let&rsquo;s Create
              <br />
              Something
              <br />
              <span className="accent-blue">Together.</span>
            </h1>
            <p className="contact-subtitle">
              Have a project in mind? We&rsquo;d love to hear from you.
            </p>
            <div className="artwork-crop artwork-crop--monogram contact-artwork">
              <img src={studioArtwork} alt="Vorénx Studio monogram artwork" />
            </div>
          </div>

          <form className="enquiry-form-card" onSubmit={handleSubmit} noValidate>
            <h2 className="enquiry-form-card__title">Tell us about your project</h2>

            <div className="form-field">
              <label htmlFor="enquiry-name" className="form-label">
                Name
              </label>
              <input
                id="enquiry-name"
                name="name"
                type="text"
                placeholder="Your name"
                value={formValues.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
              />
              {errors.name ? (
                <p id="enquiry-name-error" className="field-error" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="enquiry-email" className="form-label">
                Email
              </label>
              <input
                id="enquiry-email"
                name="email"
                type="email"
                placeholder="Your email address"
                value={formValues.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
              />
              {errors.email ? (
                <p id="enquiry-email-error" className="field-error" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="form-field form-field--service">
              <span className="form-label" id="service-choice-label">
                Service
              </span>
              <div
                className="service-choices"
                role="radiogroup"
                aria-labelledby="service-choice-label"
              >
                {SERVICE_CHOICES.map((choice) => {
                  const selected = formValues.service === choice;
                  return (
                    <button
                      key={choice}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleFieldChange('service', choice)}
                      className={`service-pill ${selected ? 'service-pill--selected' : ''}`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>
              {errors.service ? (
                <p className="field-error" role="alert">
                  {errors.service}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="enquiry-details" className="form-label">
                Project details
              </label>
              <textarea
                id="enquiry-details"
                name="details"
                placeholder="What would you like to create?"
                value={formValues.details}
                onChange={(e) => handleFieldChange('details', e.target.value)}
                className={`form-textarea ${errors.details ? 'form-textarea--error' : ''}`}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? 'enquiry-details-error' : undefined}
              />
              {errors.details ? (
                <p id="enquiry-details-error" className="field-error" role="alert">
                  {errors.details}
                </p>
              ) : null}
            </div>

            {submitError ? (
              <div className="form-submit-error" role="alert">
                {submitError}
              </div>
            ) : null}

            <ActionButton
              type="submit"
              variant="gold"
              size="plain-tall"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Enquiry'}
            </ActionButton>
          </form>
        </div>

        <ActionButton to="/" variant="blue-muted" size="plain-tall">
          Back to Home
        </ActionButton>
      </main>
    </PageTransition>
  );
}

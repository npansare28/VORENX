import { motion, useReducedMotion } from 'motion/react';
import enquirySuccessIcon from '../assets/enquiry-success.svg';
import ActionButton from '../components/ActionButton';
import PageTransition from '../components/PageTransition';
import './EnquirySentPage.css';

export default function EnquirySentPage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <PageTransition>
      <main className="enquiry-sent-main" data-name="Enquiry confirmation">
        <motion.img
          src={enquirySuccessIcon}
          alt="Enquiry sent confirmation"
          className="enquiry-sent__icon"
          initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: [0, 0, 0.2, 1] }}
        />
        <h1 className="enquiry-sent__title">Enquiry sent.</h1>
        <p className="enquiry-sent__subtitle">
          Thanks for reaching out. We&rsquo;ll be in touch soon.
        </p>
        <ActionButton to="/" variant="gold" size="plain-tall">
          Back to Home
        </ActionButton>
      </main>
    </PageTransition>
  );
}

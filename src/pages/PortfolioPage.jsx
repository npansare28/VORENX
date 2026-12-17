import { PORTFOLIO_PROJECTS } from '../data/studioData';
import ActionButton from '../components/ActionButton';
import ProjectCard from '../components/ProjectCard';
import PageTransition from '../components/PageTransition';
import './PortfolioPage.css';

export default function PortfolioPage() {
  return (
    <PageTransition>
      <main className="portfolio-main" data-name="Portfolio overview">
        <div className="portfolio-heading">
          <p className="eyebrow eyebrow--lg">SELECTED WORK</p>
          <h1 className="portfolio-title">
            Ideas into <span className="accent-blue">Impact.</span>
          </h1>
          <p className="portfolio-subtitle">A glimpse of our creative journey so far.</p>
        </div>

        <section className="portfolio-grid" aria-label="Packaging project collection">
          {PORTFOLIO_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </section>

        <div className="portfolio-actions">
          <div className="portfolio-cta-copy">
            <h2 className="portfolio-cta-title">Let&rsquo;s Create Something Together.</h2>
            <p className="portfolio-cta-subtitle">
              Have a project in mind? We&rsquo;d love to hear from you.
            </p>
          </div>
          <ActionButton to="/contact" variant="gold" size="plain">
            Get in Touch
          </ActionButton>
        </div>

        <ActionButton to="/" variant="gold" size="plain">
          Back to Home
        </ActionButton>
      </main>
    </PageTransition>
  );
}

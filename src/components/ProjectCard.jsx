import studioArtwork from '../assets/studio-artwork.png';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`artwork-crop project-card__media ${project.cropClass}`}>
        <img src={studioArtwork} alt={project.alt} />
      </div>
      <div className="project-card__caption">
        <p className="project-card__title">{project.title}</p>
      </div>
    </article>
  );
}

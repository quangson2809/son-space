import type { Project } from '../../payload-types';
import { projectMedia } from '../../config/site-media';
import { sitePresentation } from '../../config/site-presentation';
import { ProjectImage } from '../media/ProjectImage';
import './project-card.css';

type Summary = Pick<Project, 'id' | 'slug' | 'title' | 'summary' | 'projectState' | 'contribution'>;
const copy = sitePresentation.home;

export function ProjectCard({ project, headingLevel: Heading = 'h3' }: { project: Summary; headingLevel?: 'h2' | 'h3' }) {
  return <article className="studio-project" data-studio-reveal data-project-id={project.id}>
    <a href={'/du-an/' + encodeURIComponent(project.slug)} className="studio-project-link" aria-labelledby={'studio-project-' + project.id}>
      {projectMedia[project.slug] && <div className="studio-project-media" data-studio-card data-studio-reveal data-studio-image-reveal>
        <div className="studio-project-visual" data-studio-visual>
          <ProjectImage slug={project.slug} sizes="(max-width: 768px) 100vw, 1100px" />
        </div>
        <span className="studio-open-note" data-studio-pointer aria-hidden="true">{copy.work.open}</span>
      </div>}
      <div className="studio-project-copy">
        {project.projectState && <p className="studio-project-state">{project.projectState}</p>}
        <Heading className="studio-project-title" id={'studio-project-' + project.id}>{project.title}</Heading>
        <p>{project.summary}</p>
        <p className="studio-contribution">{project.contribution}</p>
        <span className="studio-case-link">{copy.work.detail}</span>
      </div>
    </a>
  </article>;
}

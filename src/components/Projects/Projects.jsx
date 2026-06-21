import { projects } from '../../data/resumeData'
import SectionHeader from '../SectionHeader/SectionHeader'
import useScrollReveal from '../../hooks/useScrollReveal'
import './Projects.scss'

function Projects() {
	return (
		<section id="projects" className="projects">
			<div className="projects__container">
				<SectionHeader title="Key Projects" subtitle="Highlights from my most impactful work" />

				<div className="projects__grid">
					{projects.map((project, i) => (
						<ProjectCard key={project.title} project={project} index={i} />
					))}
				</div>
			</div>
		</section>
	)
}

function ProjectCard({ project, index }) {
	const ref = useScrollReveal()

	return (
		<div ref={ref} className="project-card animate-in" style={{ transitionDelay: `${index * 0.1}s` }}>
			<div className="project-card__number">{String(index + 1).padStart(2, '0')}</div>
			<h3 className="project-card__title">{project.title}</h3>
			<p className="project-card__description">{project.description}</p>
			<div className="project-card__tags">
				{project.tags.map(tag => (
					<span key={tag} className="project-card__tag">
						{tag}
					</span>
				))}
			</div>
		</div>
	)
}

export default Projects

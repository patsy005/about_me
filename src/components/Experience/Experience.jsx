import { experience } from '../../data/resumeData'
import SectionHeader from '../SectionHeader/SectionHeader'
import useScrollReveal from '../../hooks/useScrollReveal'
import './Experience.scss'

function Experience() {
	return (
		<section id="experience" className="experience">
			<div className="experience__container">
				<SectionHeader title="Professional Experience" subtitle="Where I've built things and grown as an engineer" />
			</div>

			<div className="experience__timeline">
				{experience.map((entry, i) => (
					<ExperienceGroup key={i} entry={entry} index={i} />
				))}
			</div>
		</section>
	)
}

function ExperienceGroup({ entry, index }) {
	const ref = useScrollReveal()

	return (
		<div
			ref={ref}
			className={`exp-group animate-in ${entry.current ? 'exp-group--current' : ''}`}
			style={{ transitionDelay: `${index * 0.1}s` }}>
			<div className="exp-group__timeline-dot" />
			<div className="exp-group__content">
				<div className="exp-group__header">
					<h3 className="exp-group__company">{entry.company}</h3>
					<span className="exp-group__period">
						{entry.current && <span className="exp-group__badge">Current</span>}
						{entry.period}
					</span>
				</div>

				<div className="exp-group__roles">
					{entry?.roles?.map((role, i) => (
						<div key={i} className={`exp-role ${role.current ? 'exp-role--current' : ''}`}>
							<div className="exp-role__header">
								<h4 className="exp-role__title">{role.title}</h4>
								<span className="exp-role__period">{role.period}</span>
							</div>
							<ul className="exp-role__bullets">
								{role.bullets.map((bullet, j) => (
									<li key={j}>{bullet}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Experience

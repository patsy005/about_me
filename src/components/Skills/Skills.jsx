import { technicalSkills, softSkills } from '../../data/resumeData'
import SectionHeader from '../SectionHeader/SectionHeader'
import useScrollReveal from '../../hooks/useScrollReveal'
import './Skills.scss'

const CATEGORY_ICONS = {
	Languages: '{ }',
	Backend: '⚙',
	Frontend: '◈',
	Tools: '⊞',
	'Security & Integrations': '⛨',
	Testing: '✓',
	AI: '✦',
}

function Skills() {
	return (
		<section id="skills" className="skills">
			<div className="skills__container">
				<SectionHeader title="Technical Skills" subtitle="Technologies and tools I have experience with" />

				<div className="skills__grid">
					{Object.entries(technicalSkills).map(([category, items]) => (
						<SkillCategory key={category} title={category} items={items} icon={CATEGORY_ICONS[category]} />
					))}
				</div>

				<div className="skills__soft">
					<h3 className="skills__soft-title">Soft Skills</h3>
					<div className="skills__soft-list">
						{softSkills.map(skill => (
							<span key={skill} className="skills__soft-tag">
								{skill}
							</span>
						))}
					</div>
				</div>
			</div>
		</section>
	)
}

function SkillCategory({ title, items, icon }) {
	const ref = useScrollReveal()

	return (
		<div ref={ref} className="skill-card animate-in">
			<div className="skill-card__icon">{icon}</div>
			<h3 className="skill-card__title">{title}</h3>
			<div className="skill-card__tags">
				{items.map(item => (
					<span key={item} className="skill-card__tag">
						{item}
					</span>
				))}
			</div>
		</div>
	)
}

export default Skills

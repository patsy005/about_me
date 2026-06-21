import useScrollReveal from '../../hooks/useScrollReveal.js'
import SectionHeader from '../SectionHeader/SectionHeader.jsx'
import { education, languages } from '../../data/resumeData.js'
import './Education.scss'

function Education() {
	const eduRef = useScrollReveal()
	const langRef = useScrollReveal()

	return (
		<section className="education" id="education">
			<div className="education__container">
				<SectionHeader title="Education" subtitle="My academic background" />

				<div className="education__grid">
					<div ref={eduRef} className="edu-card animate-in">
						<div className="edu-card__icon">🎓</div>
						<h3 className="edu-card__degree">{education.degree}</h3>
						<p className="edu-card__school">{education.school}</p>
						<p className="edu-card__detail">{education.specialization}</p>
						<span className="edu-card__period">{education.period}</span>
					</div>

					<div ref={langRef} className="edu-card animate-in">
						<div className="edu-card__icon">🌍</div>
						<h3 className="edu-card__degree">Languages</h3>
						<div className="edu-card__languages">
							{languages.map(lang => (
								<div key={lang.name} className="lang-item">
									<span className="lang-item__name">{lang.name}</span>
									<span className="lang-item__level">{lang.level}</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Education

import useScrollReveal from '../../hooks/useScrollReveal'
import SectionHeader from '../SectionHeader/SectionHeader'
import { personalInfo } from '../../data/resumeData'
import './Contact.scss'

function Contact() {
	const ref = useScrollReveal()

	return (
		<section className="contact" id="contact">
			<div className="contact__container">
				<SectionHeader
					title="Let's Connect"
					subtitle="Feel free to reach out - I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions."
				/>

				<div ref={ref} className="contact__cards animate-in">
					<a href={`mailto:${personalInfo.email}`} className="contact-card">
						<div className="contact-card__icon">
							<svg
								width={24}
								height={24}
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth={2}
								strokeLinecap="round"
								strokeLinejoin="round">
								<rect width={20} height={16} x="2" y="4" rx="2" />
								<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
							</svg>
						</div>
						<h3 className="contact-card__title">Email</h3>
						<p className="contact-card__value">{personalInfo.email}</p>
					</a>

					<a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card">
						<div className="contact-card__icon">
							<svg
								width={24}
								height={24}
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth={2}
								strokeLinecap="round"
								strokeLinejoin="round">
								<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
								<rect width={4} height={12} x={2} y={9} />
								<circle cx={4} cy={4} r={2} />
							</svg>
						</div>
						<h3 className="contact-card__title">LinkedIn</h3>
						<p className="contact-card__value">View Profile</p>
					</a>

					<a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="contact-card">
						<div className="contact-card__icon">
							<svg
								width={24}
								height={24}
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth={2}
								strokeLinecap="round"
								strokeLinejoin="round">
								<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
								<path d="M9 18c-4.51 2-5-2-7-2" />
							</svg>
						</div>
						<h3 className="contact-card__title">GitHub</h3>
						<p className="contact-card__value">View Profile</p>
					</a>
				</div>
			</div>
		</section>
	)
}

export default Contact

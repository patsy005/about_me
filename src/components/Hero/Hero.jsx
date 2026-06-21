import { personalInfo } from '../../data/resumeData'
import './Hero.scss'

function Hero() {
	return (
		<section className="hero" id="about">
			<div className="hero__container">
				<div className="hero__badge">Available for opportunities</div>
				<h1 className="hero__title">
					Hi, I'm <span className="hero__name">{personalInfo.name}</span>
				</h1>
				<p className="hero__role">{personalInfo.title}</p>
				<p className="hero__summary">{personalInfo.summary}</p>
				<div className="hero__actions">
					<a href="#contact" className="hero__btn hero__btn--primary">
						Get in Touch
						<svg
							width={16}
							height={16}
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth={2}
							strokeLinecap="round"
							strokeLinejoin="round">
							<path d="M5 12h14M12 5l7 7-7 7" />
						</svg>
					</a>
					<a href="#experience" className="hero__btn hero__btn--outline">
						View Experience
					</a>
				</div>
				<div className="hero__scroll-hint">
					<span className="hero__scroll-dot" />
					<span>Scroll to explore</span>
				</div>
			</div>
			<div className="hero__decoration" aria-hidden="true">
				<div className="hero__circle hero__circle--1" />
				<div className="hero__circle hero__circle--2" />
				<div className="hero__circle hero__circle--3" />
			</div>
		</section>
	)
}

export default Hero

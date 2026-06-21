import useScrollReveal from '../../hooks/useScrollReveal'
import './SectionHeader.scss'

function SectionHeader({ title, subtitle, align = 'center' }) {
	const ref = useScrollReveal()

	return (
		<div ref={ref} className={`section-header section-header--${align} animate-in`}>
			<h2 className="section-header__title">{title}</h2>
			{subtitle && <p className="section-header__subtitle">{subtitle}</p>}
			<div className="section-header__accent" />
		</div>
	)
}

export default SectionHeader

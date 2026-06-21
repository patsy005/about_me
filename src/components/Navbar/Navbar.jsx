import { useEffect, useState, useRef, useCallback } from 'react'
import './Navbar.scss'

const NAV_LINKS = [
	{ label: 'About', href: '#about' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Education', href: '#education' },
	{ label: 'Contact', href: '#contact' },
]

function Navbar() {
	const [scrolled, setScrolled] = useState(false)
	const [menuOpen, setMenuOpen] = useState(false)
	const [activeSession, setActiveSession] = useState('')
	const observerPaused = useRef(false)

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40)
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	useEffect(() => {
		const sectionIds = NAV_LINKS.map(link => link.href.slice(1))
		const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean)

		const observer = new IntersectionObserver(
			entries => {
				if (observerPaused.current) return
				const visible = entries
					.filter(e => e.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
				if (visible.length > 0) {
					setActiveSession(visible[0].target.id)
				}
			},
			{ rootMargin: '-20% 0px -60% 0px', threshold: 0 },
		)

		sections.forEach(section => observer.observe(section))
		return () => observer.disconnect()
	}, [])

	const handleNavClick = useCallback((e, sectionId) => {
		e.preventDefault()
		setMenuOpen(false)
		setActiveSession(sectionId)
		observerPaused.current = true
		document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
		setTimeout(() => {
			observerPaused.current = false
		}, 800)
	}, [])

	useEffect(() => {
		if (menuOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [menuOpen])

	return (
		<nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
			<div className="navbar__inner">
				<a href="#about" className="navbar__logo">
					<span className="navbar__logo-dot" />
					Portfolio
				</a>

				<button
					className={`navbar__burger ${menuOpen ? 'navbar__burger--open' : ''}`}
					onClick={() => setMenuOpen(v => !v)}
					aria-label="Toggle menu">
					<span />
					<span />
					<span />
				</button>

				<ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
					{NAV_LINKS.map(link => (
						<li key={link.href}>
							<a
								href={link.href}
								className={activeSession === link.href.slice(1) ? 'active' : ''}
								onClick={e => handleNavClick(e, link.href.slice(1))}>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</div>
		</nav>
	)
}
export default Navbar

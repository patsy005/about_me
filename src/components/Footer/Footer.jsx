import './Footer.scss'

function Footer() {
	const year = new Date().getFullYear()

	return (
		<footer className="footer">
			<div className="footer__container">
				<p className="footer__text">
					&copy; {year} - Built with React &amp; a touch of creativity. All rights reserved.
				</p>
				<div className="footer__dot" />
			</div>
		</footer>
	)
}

export default Footer

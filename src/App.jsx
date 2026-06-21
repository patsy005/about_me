import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Education from './components/Education/Education'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

function App() {
	return (
		<>
			<Navbar />
			<main>
				<Hero />
				<Skills />
				<Experience />
				<Projects />
				<Education />
				<Contact />
				<Footer />
			</main>
		</>
	)
}

export default App

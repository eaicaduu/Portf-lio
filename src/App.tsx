import Header from './components/Header'
import Main from './components/Main'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

import './css/Geral.css'
import './css/Header.css'
import './css/Footer.css'
import './css/Button.css'
import './css/Main.css'
import './css/Contact.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Main />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

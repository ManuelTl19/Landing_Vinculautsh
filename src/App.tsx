import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Videoclip from './components/Videoclip'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Tecnologias from './components/Tecnologias'
import Team from './components/Team'
import CTA from './components/CTA'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Videoclip />
        <Features />
        <HowItWorks />
        <Tecnologias />
        <Team />
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export default App

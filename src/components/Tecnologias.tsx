import { useEffect, useState } from 'react'
import Reveal from './Reveal'

const technologies = [
  {
    name: 'Express.js',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
        alt: 'Express.js',
      },
    ],
    description:
      'Construimos una API rápida y ordenada para conectar la aplicación con sus datos y servicios.',
  },
  {
    name: 'React + Vite',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
        alt: 'React',
      },
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg',
        alt: 'Vite',
      },
    ],
    description:
      'Creamos una interfaz ágil e interactiva, con componentes reutilizables y tiempos de carga rápidos.',
  },
  {
    name: 'MongoDB Atlas',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
        alt: 'MongoDB',
      },
    ],
    description:
      'Almacenamos la información de forma flexible y segura en una base de datos en la nube.',
  },
  {
    name: 'Tailwind CSS',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
        alt: 'Tailwind CSS',
      },
    ],
    description:
      'Damos estilo a cada pantalla con una interfaz consistente, adaptable y fácil de mantener.',
  },
  {
    name: 'Flutter',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
        alt: 'Flutter',
      },
    ],
    description:
      'Desarrollamos la aplicación móvil para que estudiantes puedan usar Conecta desde su celular.',
  },
  {
    name: 'Firebase',
    logos: [
      {
        src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg',
        alt: 'Firebase',
      },
    ],
    description:
      'Complementamos la app con servicios en la nube que facilitan funciones y comunicación en tiempo real.',
  },
]

function Tecnologias() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeTechnology = technologies[activeIndex]

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + technologies.length) % technologies.length)
  }

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % technologies.length)
  }

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % technologies.length)
    }, 4000)
    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <Reveal className="section technologies" id="technologies">
      <div className="container">
        <div className="technologies__layout">
          <div
            className="technologies__carousel"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Tecnologías"
          >
            <div className="technologies__stage">
              <button
                className="technologies__arrow"
                type="button"
                onClick={showPrevious}
                aria-label="Tecnología anterior"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <div
                className="technologies__card"
                role="group"
                aria-roledescription="diapositiva"
                aria-label={`${activeIndex + 1} de ${technologies.length}`}
                aria-live="polite"
              >
                <div className="technologies__logos">
                  {activeTechnology.logos.map((logo) => (
                    <img key={logo.alt} src={logo.src} alt={logo.alt} loading="lazy" />
                  ))}
                </div>
                <h3>{activeTechnology.name}</h3>
              </div>
              <button
                className="technologies__arrow"
                type="button"
                onClick={showNext}
                aria-label="Tecnología siguiente"
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>

            <div className="technologies__indicators" role="group" aria-label="Seleccionar tecnología">
              {technologies.map((technology, index) => (
                <button
                  key={technology.name}
                  type="button"
                  className={index === activeIndex ? 'is-active' : ''}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Mostrar ${technology.name}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                />
              ))}
            </div>
          </div>

          <div className="technologies__content" aria-live="polite">
            <span className="section-eyebrow">Tecnología que conecta</span>
            <h2 className="section-heading">Las herramientas detrás de Vincula.</h2>
            <p className="section-copy">
              {activeTechnology.description}
            </p>
            <span className="technologies__active-name">{activeTechnology.name}</span>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default Tecnologias
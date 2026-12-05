import { useState } from 'react'
import videoclip from '../assets/VinculaUtshVideoclip.mp4'
import Reveal from './Reveal'

function Videoclip() {
  const [isMuted, setIsMuted] = useState(true)

  return (
    <Reveal className="section videoclip" id="videoclip">
      <div className="container videoclip__layout">
        <div className="videoclip__content">
          <span className="section-eyebrow">LA APP QUE TE ACOMPAÑA</span>
          <h2 className="section-heading">Tu camino a la estadía, más claro.</h2>
          <p className="section-copy">
            Conoce Vincula UTSH y descubre cómo puede acompañarte durante tu proceso de estadía.
          </p>
        </div>
        <div className="videoclip__frame">
          <div className="videoclip__crop">
            <video
              className="videoclip__player"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="metadata"
              aria-label="Video de presentación de Vincula UTSH"
            >
              <source src={videoclip} type="video/mp4" />
              Tu navegador no puede reproducir este video.
            </video>
          </div>
          <button
            className="videoclip__sound"
            type="button"
            aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
            aria-pressed={!isMuted}
            onClick={() => setIsMuted((muted) => !muted)}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M11 5 6 9H3v6h3l5 4V5Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
              {isMuted ? (
                <path
                  d="m16 9 5 6m0-6-5 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              ) : (
                <path
                  d="M15 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.8"
                />
              )}
            </svg>
          </button>
        </div>
      </div>
    </Reveal>
  )
}

export default Videoclip
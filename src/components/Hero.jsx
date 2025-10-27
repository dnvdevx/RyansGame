import React from 'react'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-clouds"></div>
        <div className="hero-stars"></div>
      </div>
      
      {/* Floating characters */}
      <div className="floating-chars">
        <div className="char"></div>
        <div className="char"></div>
        <div className="char"></div>
        <div className="char"></div>
      </div>
      
      <div className="hero-content">
        <h1 className="hero-title">Group chat that's all fun & games</h1>
        <p className="hero-description">
          Discord is great for playing games and chilling with friends, or even building a worldwide community. 
          Customize your own space to talk, play, and hang out.
        </p>
        <div className="hero-actions">
          <button className="btn btn-light">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
              <path d="M12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z"/>
            </svg>
            Download for Windows
          </button>
          <button className="btn btn-dark">
            Open Discord in your browser
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero

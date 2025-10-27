import React, { useState } from 'react'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src="/logo.png" alt="Logo" width="124" height="34" />
        </div>
        
        <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="#download">Download</a>
          <a href="#nitro">Nitro</a>
          <a href="#discover">Discover</a>
          <a href="#safety">Safety</a>
          <a href="#support">Support</a>
          <a href="#blog">Blog</a>
          <a href="#careers">Careers</a>
        </div>

        <div className="navbar-actions">
          <button className="navbar-button login">Log in</button>
        </div>

        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar

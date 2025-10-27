import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3 className="footer-heading">Product</h3>
          <a href="#download">Download</a>
          <a href="#nitro">Nitro</a>
          <a href="#status">Status</a>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Company</h3>
          <a href="#about">About</a>
          <a href="#jobs">Jobs</a>
          <a href="#brand">Branding</a>
          <a href="#newsroom">Newsroom</a>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Resources</h3>
          <a href="#college">College</a>
          <a href="#support">Support</a>
          <a href="#safety">Safety</a>
          <a href="#blog">Blog</a>
          <a href="#feedback">Feedback</a>
          <a href="#developers">Developers</a>
          <a href="#streamkit">Streamkit</a>
        </div>
        <div className="footer-column">
          <h3 className="footer-heading">Policies</h3>
          <a href="#terms">Terms</a>
          <a href="#privacy">Privacy</a>
          <a href="#cookies">Cookie Settings</a>
          <a href="#guidelines">Guidelines</a>
          <a href="#acknowledgements">Acknowledgements</a>
          <a href="#licenses">Licenses</a>
          <a href="#moderation">Moderation</a>
        </div>
      </div>
      <div className="footer-divider"></div>
      <div className="footer-bottom">
        <div className="footer-logo">
          <img src="/logo.png" alt="Logo" width="124" height="34" />
        </div>
        <button className="btn btn-primary footer-signup">Sign up</button>
      </div>
      <div className="discord-got-text">
        <h1>DISCORD X GOT</h1>
      </div>
    </footer>
  )
}

export default Footer

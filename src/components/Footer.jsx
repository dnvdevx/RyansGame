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
          <svg width="124" height="34" viewBox="0 0 124 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M107.707 14.8C107.707 8.477 112.184 4 118.607 4C125.03 4 129.507 8.477 129.507 14.8C129.507 21.123 125.03 25.6 118.607 25.6C112.184 25.6 107.707 21.123 107.707 14.8ZM91.7679 14.8C91.7679 8.477 96.2449 4 102.668 4C109.091 4 113.568 8.477 113.568 14.8C113.568 21.123 109.091 25.6 102.668 25.6C96.2449 25.6 91.7679 21.123 91.7679 14.8ZM123.87 14.8C123.87 17.259 121.867 19.262 119.407 19.262C116.948 19.262 114.945 17.259 114.945 14.8C114.945 12.341 116.948 10.338 119.407 10.338C121.867 10.338 123.87 12.341 123.87 14.8ZM108.454 4H95.081V25.6H99.768V18.12H103.827L104.774 25.6H109.76L108.813 18.12C111.896 17.259 114.055 14.587 114.055 11.301C114.055 7.249 110.72 4 106.439 4H95.081Z" fill="#5865F2"/>
            <path d="M61.5 8.40909V18.1591H76V21.75H61.5V31.5H57.75V8.40909H61.5Z" fill="white"/>
            <path d="M58.0638 31.5L46.5 19.8614L58.0638 8.40909H52.5841L41 19.8614L52.5841 31.5H58.0638Z" fill="white"/>
          </svg>
        </div>
        <button className="btn btn-primary footer-signup">Sign up</button>
      </div>
    </footer>
  )
}

export default Footer

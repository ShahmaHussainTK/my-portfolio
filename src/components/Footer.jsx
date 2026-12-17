
import React from 'react'

const Footer = () => {
  return (
    <footer id="footer">

      <div className="footer-container">

        <h2>SHAHMA HUSSAIN</h2>

        <p>MERN Stack Developer | MCA Graduate</p>

        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/shahma-hussain-tk-29001a426/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/ShahmaHussainTK"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:shahmahuzaiintk@gmail.com">
            Email
          </a>
        </div>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>

        <div className="footer-bottom">
          <p>
            &copy; 2026 Shahma Hussain. All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  )
}

export default Footer

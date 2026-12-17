
import React from 'react'

const Contact = () => {
  return (
    <section id="contact">

      <div className="contact-container">

        <div className="contact-heading">
          <h4>GET IN TOUCH</h4>
          <h2>Let's Connect</h2>
          <p>
            I'm currently looking for opportunities to start my career
            as a Junior Frontend Developer. If you have an opportunity
            or would like to discuss a project, feel free to reach out.
          </p>
        </div>

        <div className="contact-card">

          <h3>Contact Information</h3>

          <div className="contact-links">
            <a href="mailto:shahmahuzaiintk@gmail.com">
              <span>✉️</span>
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/shahma-hussain-tk-29001a426/"
              target="_blank"
              rel="noreferrer"
            >
              <span>💼</span>
              LinkedIn
            </a>

            <a
              href="https://github.com/ShahmaHussainTK"
              target="_blank"
              rel="noreferrer"
            >
              <span>💻</span>
              GitHub
            </a>

            <p>📍 UAE</p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Contact

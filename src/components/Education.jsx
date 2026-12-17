
import React from 'react'

const Education = () => {
  return (
    <section id="education">

      <div className="education-container">

        <div className="education-heading">
          <h4>MY JOURNEY</h4>
          <h2>Education & Internship</h2>
        </div>

        <div className="education-timeline">

          {/* MCA */}
          <div className="education-card">
            <span className="education-year">2024 – 2026</span>
            <h3>Master of Computer Applications (MCA)</h3>
            <h4>University of Calicut</h4>
            <p>Postgraduate Degree</p>
          </div>

          {/* BCA */}
          <div className="education-card">
            <span className="education-year">2021 – 2024</span>
            <h3>Bachelor of Computer Applications (BCA)</h3>
            <h4>University of Calicut</h4>
            <p>Undergraduate Degree</p>
          </div>

          {/* Internship */}
          <div className="education-card">
            <span className="education-year">
              February 2026 – Present
            </span>
            <h3>MERN Stack Development Internship</h3>
            <h4>Techolas Technologies</h4>
            <p>
              Focus: React.js, Node.js, Express.js and MongoDB.
              Practical experience in developing web applications.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Education


import React from 'react'

const Skills = () => {
  return (
    <section id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <h4>WHAT I KNOW</h4>
          <h2>Technical Skills</h2>
          <p>Technologies and tools I use to build web applications.</p>
        </div>

        <div className="skills-grid">

          {/* Frontend Development */}
          <div className="skill-card">
            <h3>Frontend Development</h3>

            <div className="skill-list">
              <div className="skill-item">
                <p>HTML5</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "85%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>CSS3</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "80%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>JavaScript (ES6+)</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "70%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>React.js</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "70%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>Redux Toolkit</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "55%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>Bootstrap</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "80%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>Tailwind CSS</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "65%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Backend Development */}
          <div className="skill-card">
            <h3>Backend Development</h3>

            <div className="skill-list">
              <div className="skill-item">
                <p>Node.js</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "65%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>Express.js</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "65%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Database */}
          <div className="skill-card">
            <h3>Database</h3>

            <div className="skill-list">
              <div className="skill-item">
                <p>MySQL</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "75%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>MongoDB</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "60%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>SQLite</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "60%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="skill-card">
            <h3>Tools & Technologies</h3>

            <div className="skill-list">
              <div className="skill-item">
                <p>Git & GitHub</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "75%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>VS Code</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "85%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>Postman</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "65%" }}></div>
                </div>
              </div>

              <div className="skill-item">
                <p>REST APIs</p>
                <div className="skill-bar">
                  <div className="skill-progress" style={{ width: "65%" }}></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Skills

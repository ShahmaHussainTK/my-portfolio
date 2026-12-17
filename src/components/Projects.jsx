
import React from 'react'

const Projects = () => {
  return (
    <section id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <h4>MY WORK</h4>
          <h2>Featured Projects</h2>
          <p>Some projects I've worked on using my development skills.</p>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">
            <h3>NextNest</h3>
            <h4>Skill Gap Analysis & Learning Path Generator</h4>

            <p>
              A web application that helps users identify skill gaps
              based on their target career. It analyzes existing skills
              and generates a personalized learning roadmap to help
              users improve their technical knowledge.
            </p>

            <p className="tech-stack">
              React.js | Node.js | Express.js | MySQL
            </p>

            <a
              href="https://github.com/ShahmaHussainTK/skillgap-analysis"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub ↗
            </a>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <h3>TechTrash</h3>
            <h4>E-Waste Management System</h4>

            <p>
              A web-based e-waste management platform that allows
              citizens to submit electronic waste pickup requests
              and track their status. It includes an admin panel
              for managing pickup requests and citizen information.
            </p>

            <p className="tech-stack">
              Python | Flask | SQLite | HTML5 | CSS3
            </p>

            <a
              href="https://github.com/ShahmaHussainTK/E-waste"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub ↗
            </a>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <h3>Student Support Chatbot</h3>
            <h4>Academic Assistance System</h4>

            <p>
              A student support chatbot designed to assist BCA
              students by answering frequently asked questions
              about courses, academic programs and administrative
              information through a user-friendly interface.
            </p>

            <p className="tech-stack">
              Python | MySQL
            </p>
          </div>
         {/* Project 4 */}
          <div className="project-card">
            <h3>Budget Buddy</h3>
            <h4>Personal Expense Tracker</h4>

            <p>
              A personal finance management application designed to help users track income,
               manage expenses, monitor spending habits, and maintain better control over their budgets.
            </p>

            <p className="tech-stack">
              HTML | CSS | Javascript | Bootstrap
            </p>

            <a
              href="https://github.com/ShahmaHussainTK/BudgetBuddy"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects

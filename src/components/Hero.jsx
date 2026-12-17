
import React from 'react'

const Hero = () => {
  return (
    <div>
      <section id="home">

        <div className="hero-content">
          <h4>Hello, I'm</h4>
          <h1>Shahma Hussain TK</h1>
         <h4 className="hero-role">MERN Stack Developer</h4>

          <p>
            I'm an MCA graduate and passionate web developer with a foundation
            in React.js, JavaScript, Node.js and modern web technologies.
            I enjoy creating clean, responsive and user-friendly websites
            that turn ideas into meaningful digital experiences.
          </p>
<a href="#projects" className="hero-btn">
  View My Work
</a>

<a href="#contact" className="hero-btn">
  Contact Me
</a>
        </div>

       <div className="hero-image">
        <div className="circle circle-one"></div>
  <div className="circle circle-two"></div>

  <div className="ring ring-one"></div>
  <div className="ring ring-two"></div>

  <img src="/profile.jpg" alt="Shahma Hussain" />
</div>

      </section>
    </div>
  )
}

export default Hero

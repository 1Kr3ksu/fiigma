import './App.css'

function App() {
  return (
    <>
      <section id="hero">
        <div className="hero-content">
          <h1>Kacper</h1>
          <p className="hero-subtitle">Creative Developer & Designer</p>
          <p className="hero-description">Building beautiful and functional digital experiences</p>
          <div className="hero-cta">
            <a href="#about" className="cta-button">Learn about me</a>
            <a href="mailto:hello@example.com" className="cta-button secondary">Get in touch</a>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="about-container">
          <h2>About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate developer with a keen eye for design. I specialize in creating modern web applications that are not only beautiful but also highly functional and user-friendly.
              </p>
              <p>
                With expertise in front-end development, I love working with React, JavaScript, and modern CSS. I believe in writing clean, maintainable code and delivering exceptional user experiences.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new design trends, contributing to open-source projects, or sharing knowledge with the developer community.
              </p>
            </div>
            <div className="about-highlights">
              <div className="highlight-item">
                <h3>Specialties</h3>
                <ul>
                  <li>Front-end Development</li>
                  <li>UI/UX Design</li>
                  <li>React & JavaScript</li>
                  <li>Web Performance</li>
                </ul>
              </div>
              <div className="highlight-item">
                <h3>Connect</h3>
                <ul>
                  <li><a href="https://github.com" target="_blank">GitHub</a></li>
                  <li><a href="https://linkedin.com" target="_blank">LinkedIn</a></li>
                  <li><a href="https://twitter.com" target="_blank">Twitter</a></li>
                  <li><a href="mailto:hello@example.com">Email</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="portfolio-footer">
        <p>&copy; 2024 Kacper. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App

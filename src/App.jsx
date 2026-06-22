function App() {
  return (
    <main>
      <section id="about" className="hero">
        <h1>Portfolio</h1>
        <p className="hero-subtitle">Felix</p>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <div className="info-block">
          Always learning and building with web tech.
        </div>
      </section>

      <section id="resume">
        <h2>About me</h2>
        <div className="info-block">
          I enjoy building projects and learning new technologies.
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="project-list">
          <span>Tic Tac Toe Game</span>
          <span>To-Do List App</span>
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <div className="info-block">
          GitHub: <a href="https://github.com/fxvghese" target="_blank">Visit my GitHub</a>
        </div>
      </section>
    </main>
  )
}

export default App
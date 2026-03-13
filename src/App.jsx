import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="features">
        <div className="features-header">
          <h2>Why choose us?</h2>
          <p>Powerful features to build modern applications</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <svg className="feature-icon" role="presentation" aria-hidden="true">
              <use href="/icons.svg#documentation-icon"></use>
            </svg>
            <h3>Lightning Fast</h3>
            <p>Experience blazing fast build times with our optimized bundler and instant module replacement.</p>
            <a href="https://vite.dev/" target="_blank" className="feature-link">Learn more</a>
          </div>

          <div className="feature-card">
            <svg className="feature-icon" role="presentation" aria-hidden="true">
              <use href="/icons.svg#social-icon"></use>
            </svg>
            <h3>Developer Friendly</h3>
            <p>Enjoy a seamless development experience with hot module replacement and extensive documentation.</p>
            <a href="https://react.dev/" target="_blank" className="feature-link">Explore</a>
          </div>

          <div className="feature-card">
            <svg className="feature-icon" role="presentation" aria-hidden="true">
              <use href="/icons.svg#github-icon"></use>
            </svg>
            <h3>Open Source</h3>
            <p>Join our thriving community of developers and contribute to the next generation of web tools.</p>
            <a href="https://github.com/vitejs/vite" target="_blank" className="feature-link">Join us</a>
          </div>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App

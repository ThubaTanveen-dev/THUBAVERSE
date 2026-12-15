import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Home from './Home'
import Explore from './Explore'
import Discover from './Discover'
import Quiz from './Quiz'
import About from './About'

function App() {
  return (
    
    <BrowserRouter>
      <div className="app">

        <nav className="navbar">
          <Link to="/" className="logo brand-logo">

            <svg
              className="brand-icon"
              viewBox="0 0 60 60"
              fill="none"
            >
              <circle
                cx="30"
                cy="30"
                r="13"
                stroke="#a5b4fc"
                strokeWidth="2"
              />

              <ellipse
                cx="30"
                cy="30"
                rx="27"
                ry="10"
                transform="rotate(-30 30 30)"
                stroke="#b9a5ff"
                strokeWidth="2"
              />

              <path
                d="M43 12 L45 18 L51 20 L45 22 L43 28 L41 22 L35 20 L41 18 Z"
                fill="#ffffff"
              />
            </svg>

            <span className="brand-text">
              <span className="brand-name">THUBAVERSE</span>
              <span className="brand-tagline">
                A universe created by Thuba
              </span>
            </span>

          </Link>

          <div className="nav-links">
            <Link to="/explore">Explore</Link>
            <Link to="/discover">Discover</Link>
            <Link to="/quiz">Quiz</Link>
            <Link to="/about">About</Link>
          </div>

          <Link to="/explore" className="nav-button">
            Start Exploring
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <footer>
          <p>✦ THUBAVERSE — A universe created by Thuba.</p>
        </footer>
        <Analytics />

      </div>
    </BrowserRouter>
  )
}

export default App



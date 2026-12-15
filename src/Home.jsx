

import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Explore Beyond.</h1>
          <h2>Discover Everything.</h2>

          <p>
            Your journey through the universe starts here.
            Explore planets, discover cosmic wonders and test
            your space knowledge.
          </p>

          <Link to="/explore" className="explore-button">
            Start Your Journey ↗
          </Link>
        </div>

        <div className="planet-scene">
          <div className="planet"></div>
          <div className="orbit"></div>
        </div>
      </section>
    </main>
  )
}

export default Home

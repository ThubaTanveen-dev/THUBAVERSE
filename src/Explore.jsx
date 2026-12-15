


import { useState } from 'react'

function Explore() {
  const [selectedPlanet, setSelectedPlanet] = useState(null)

  const planets = [
    {
      name: 'Mercury',
      image: 'https://images-assets.nasa.gov/image/PIA15162/PIA15162~orig.jpg',
      type: 'Terrestrial Planet',
      distance: '58 million km',
      fact: 'Mercury is the smallest planet and closest to the Sun.'
    },
    {
      name: 'Venus',
      image: 'https://images-assets.nasa.gov/image/PIA00271/PIA00271~orig.jpg',
      type: 'Terrestrial Planet',
      distance: '108 million km',
      fact: 'Venus is the hottest planet in our solar system.'
    },
    {
      name: 'Earth',
      image: 'https://images-assets.nasa.gov/image/PIA18033/PIA18033~orig.jpg',
      type: 'Terrestrial Planet',
      distance: '150 million km',
      fact: 'Earth is the only world where life is currently known to exist.'
    },
    {
      name: 'Mars',
      image: 'https://images-assets.nasa.gov/image/PIA04591/PIA04591~orig.jpg',
      type: 'Terrestrial Planet',
      distance: '228 million km',
      fact: 'Mars is known as the Red Planet.'
    },
    {
      name: 'Jupiter',
      image: 'https://images-assets.nasa.gov/image/PIA02873/PIA02873~orig.jpg',
      type: 'Gas Giant',
      distance: '778 million km',
      fact: 'Jupiter is the largest planet in our solar system.'
    },
    {
      name: 'Saturn',
      image: 'https://images-assets.nasa.gov/image/PIA01364/PIA01364~orig.jpg',
      type: 'Gas Giant',
      distance: '1.4 billion km',
      fact: 'Saturn is famous for its spectacular rings.'
    },
    {
      name: 'Uranus',
      image: 'https://images-assets.nasa.gov/image/PIA18182/PIA18182~orig.jpg',
      type: 'Ice Giant',
      distance: '2.9 billion km',
      fact: 'Uranus rotates on its side.'
    },
    {
      name: 'Neptune',
      image: 'https://images-assets.nasa.gov/image/PIA01492/PIA01492~orig.jpg',
      type: 'Ice Giant',
      distance: '4.5 billion km',
      fact: 'Neptune has extremely powerful winds.'
    }
  ]

  return (
    <main className="planet-explorer">
      <div className="section-heading">
        <p>EXPLORE OUR COSMIC NEIGHBOURHOOD</p>
        <h1>Meet the Planets</h1>
        <span>Discover the eight planets of our solar system.</span>
      </div>

      <div className="planet-grid">
        {planets.map((planet) => (
          <button
            className={`planet-card ${
              selectedPlanet?.name === planet.name ? 'active-planet' : ''
            }`}
            key={planet.name}
            onClick={() => setSelectedPlanet(planet)}
          >
            <img src={planet.image} alt={planet.name} />
            <div className="planet-card-content">
              <h3>{planet.name}</h3>
              <p>{planet.type}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedPlanet && (
        <div className="selected-planet">
          <h2>{selectedPlanet.name}</h2>
          <p className="planet-type">{selectedPlanet.type}</p>
          <p className="planet-distance">
            Distance from Sun: {selectedPlanet.distance}
          </p>

          <div className="planet-fact">
            <h3>✦ Did You Know?</h3>
            <p>{selectedPlanet.fact}</p>
          </div>
        </div>
      )}
    </main>
  )
}

export default Explore

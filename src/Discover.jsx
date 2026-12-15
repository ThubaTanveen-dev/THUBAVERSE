
function Discover() {
  const discoveries = [
    {
      title: 'Black Holes',
      image: 'https://images-assets.nasa.gov/image/PIA16695/PIA16695~orig.jpg',
      description: 'Regions of space where gravity is so strong that even light cannot escape.'
    },
    {
      title: 'Galaxies',
      image: 'https://images-assets.nasa.gov/image/PIA15416/PIA15416~orig.jpg',
      description: 'Enormous collections of stars, gas, dust and dark matter held together by gravity.'
    },
    {
      title: 'Nebulae',
      image: 'https://images-assets.nasa.gov/image/PIA17563/PIA17563~orig.jpg',
      description: 'Beautiful clouds of gas and dust where stars are often born.'
    }
  ]

  return (
    <main className="discoveries">
      <div className="section-heading">
        <p>UNLOCK THE MYSTERIES OF SPACE</p>
        <h2>Cosmic Discoveries</h2>
      </div>

      <div className="discovery-grid">
        {discoveries.map((item) => (
          <div className="discovery-card" key={item.title}>
            <img
              src={item.image}
              alt={item.title}
              className="discovery-image"
            />

            <div className="discovery-card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Discover


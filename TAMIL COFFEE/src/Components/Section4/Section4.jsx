import React from 'react'
import './Section4.css'

const features = [
{
	icon: '<i class="fa-solid fa-location-dot"></i>',
	title: 'Shade-Grown in Western Ghats',
	description: 'Our beans grow slowly under a canopy of native forest trees, developing complex, naturally sweet flavors.'
},

{
	icon: '<i class="fa-solid fa-fire"></i>',
	title: 'Artisanal Micro-Roasting',
	description: 'Roasted in small batches with strict sensory profiling, maximizing the unique terroir of each estate.'
},

{
	icon: '<i class="fa-solid fa-handshake"></i>',
	title: '100% Direct Trade',
	description: 'We cut out middlemen to pay our growers up to 50% above fair-trade prices, supporting local livelihoods.'
},

{
	icon: '<i class="fa-solid fa-cube"></i>',
	title: 'Eco-Fresh Valve Bags',
	description: 'Packaged in plastic-free, compostable bags that block light and moisture to lock in freshness.'
},

]
const Section4 = () => {
	return (
		<>
<section className="why-section">
      <div className="why-container">
        <div className="why-header">
          <span className="why-tag">WHY CHOOSE US</span>
          <h2 className="why-title">Cultivating Excellence, From Farm To Cup</h2>
        </div>

        <div className="why-grid">
          {features.map((item, index) => (
            <div className="why-card" key={index}>
              <div className="icon-wrapper">
                <span>{item.icon}</span>
              </div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>

		</>
	)
}

export default Section4
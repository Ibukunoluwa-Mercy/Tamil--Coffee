import React from 'react'
import './Section3.css'
import Master from '../../assets/master-roaster.svg'
import Story1 from '../../assets/story.png'
import Story2 from '../../assets/carousel4.jpg'

const Section3 = () => {
  return (
    <>
      <section className="story-section">
      <div className="story-container">
        <div className="story-text-content">
          <span className="story-tag">OUR STORY</span>
          <h2 className="story-title">
            Brewing Tamil Nadu's Heritage <br />
            <span className="highlight">With Global Standards</span>
          </h2>
          <p className="story-description">
            Deep in the misty peaks of the Western Ghats, where wild orchids bloom and the air is 
            scented with cardamom, lies the birthplace of our exceptional beans. Tamil Nadu-Based 
            Coffee Co. was born out of a passion to honor the century-old South Indian filter coffee 
            tradition while introducing Single Origin coffees that rival the world's best.
          </p>
          <p className="story-description">
            We collaborate directly with small-holder estate owners in Valparai, the Nilgiris, and 
            Shevaroys, ensuring fair pay and sustainable practices. Each bean is slowly roasted to 
            order in our state-of-the-art facility, unlocking complex profiles of chocolate, spices, and 
            bright citrus.
          </p>

          <div className="founder-footer">
            <div className="founder-avatar">
              <span><img src={Master} alt="Master Roaster" /></span>
            </div>
            <div>
              <h4 className="founder-name">Master Roaster & Founder</h4>
              <p className="founder-company">Tamil Nadu-Based Coffee Co.</p>
            </div>
          </div>
        </div>
        <div className="story-image-content">
          <div className="image-large">
            <img 
              src={Story1} alt="Coffee cup on wooden table" />
          </div>
          <div className="image-small">
            <img 
              src={Story2} alt="People enjoying coffee"/>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}
export default Section3
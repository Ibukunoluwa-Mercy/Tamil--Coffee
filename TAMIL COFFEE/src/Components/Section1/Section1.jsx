import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import './Section1.css'
import Carousel1 from '../../assets/carousel4.jpg'
import Carousel2 from '../../assets/carousel3.jpg'
import Carousel3 from '../../assets/carousel2.jpg'
import Carousel4 from '../../assets/carousel1.jpg'

const slides = [
  {
    id: "01",
    subtitle: "PREMIUM COFFEE",
    title1: "Awaken Your Senses",
    title2: "Elevate Your Day",
    description: "Discover the perfect balance of rich flavors and aromas, crafted from the world's finest beans.",
    image: Carousel1
  },

  {
    id: "02",
    subtitle: "PREMIUM COFFEE",
    title1: "Expertly Roasted",
    title2: "Freshly Brewed",
    description: "Carefully roasted in small batches to preserve and extract the unique characteristics of each harvest.",
    image: Carousel2
  },

  {
    id: "03",
    subtitle: "PREMIUM COFFEE",
    title1: "Ethically Sourced",
    title2: "Sustainably Grown",
    description: "Supporting local farming communities and preserving the ecosystem through direct trade relationships.",
    image: Carousel3
  },

  {
    id: "04",
    subtitle: "PREMIUM COFFEE",
    title1: "Crafted With Care",
    title2: "For True Connoisseurs",
    description: "Bringing you the authentic taste of South India with premium, hand-picked coffee beans.",
    image: Carousel4
  },
];

const Section1 = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };
const currentSlide = slides[currentIndex];

useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);
  return (
    <>
    

<div className="hero-container">
      <div className="hero-content">
        <span className="hero-subtitle">{currentSlide.subtitle}</span>
        <h1 className="hero-title">
          {currentSlide.title1} <br />
          <span>{currentSlide.title2}</span>
        </h1>
        <p className="hero-desc">{currentSlide.description}</p>

        <div className="hero-buttons">
          <button className="btn-primary">SHOP COLLECTION</button>
          <button className="btn-secondary">LEARN MORE</button>
        </div>

        <div className="hero-footer">
          <span>{currentSlide.id}</span>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${((currentIndex + 1) / slides.length) * 100}%` }}
            ></div>
          </div>
          <span>04</span>
        </div>
      </div>

      <div className="hero-image-container">
        <img src={currentSlide.image} alt="Coffee Experience" className="hero-image" />
        
        <div className="slider-nav-buttons">
          <button className="nav-btn" onClick={prevSlide}>
            <i class="fa-solid fa-angle-left"></i>
          </button>
          <button className="nav-btn" onClick={nextSlide}>
            <i class="fa-solid fa-angle-right"></i>
          </button>
        </div>
      </div>
    </div>

    </>
  )
}
export default Section1
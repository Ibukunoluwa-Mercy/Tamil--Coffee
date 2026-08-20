import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './HeroCarousel.css'
import FooterCarousel1 from '../../assets/footer-carousel1.jpg'
import FooterCarousel2 from '../../assets/footer-carousel2.jpg'
import FooterCarousel3 from '../../assets/footer-carousel3.jpg'

const HeroCarousel = () => {
    const slides = [
        {
            id: 1,
            tag: "AFFOGATOS & FRAPPÉS",
            title: "Indulgent Coffee Treats",
            description: "Decadent single origin pours paired with premium vanilla bean ice cream and fine spices.",
            image: FooterCarousel1
        },
        {
            id: 2,
            tag: "SIGNATURE COLD BREW",
            title: "Slow Dripped, Cold Steeped",
            description: "Steeped for 18 hours in mountain water to extract natural cacao tones and zero bitterness.",
            image:FooterCarousel2
        },
                {
            id: 2,
            tag: "SIGNATURE COLD BREW",
            title: "Slow Dripped, Cold Steeped",
            description: "Steeped for 18 hours in mountain water to extract natural cacao tones and zero bitterness.",
            image:FooterCarousel3
        }
    ];

    return (
        <div className="hero-carousel-container">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect={'fade'} 
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop={true}
                className="mySwiper"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div
                            className="slide-bg"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="slide-overlay">
                                <div className="slide-content">
                                    <span className="slide-tag">{slide.tag}</span>
                                    <h2 className="slide-title">{slide.title}</h2>
                                    <p className="slide-description">{slide.description}</p>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}
export default HeroCarousel
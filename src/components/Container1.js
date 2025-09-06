import React, { useState, useEffect } from 'react';

const Container1 = ({ content }) => {
  const images = content?.images || [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length > 0) {
      const timer = setInterval(() => {
        setIndex((prev) => (prev + 1) % images.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [images.length]);

  if (images.length === 0) return null;

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section id="c1" className="container-box carousel">
      <div className="carousel-slide">
        <img 
          src={images[index].src} 
          alt={`slide-${index}`} 
          className="carousel-img" 
        />
        <button className="arrow left" onClick={prevSlide}>⮜</button>
        <button className="arrow right" onClick={nextSlide}>⮞</button>
      </div>
      <div className="carousel-dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? 'active' : ''}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
};

export default Container1;

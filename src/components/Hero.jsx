import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = ({ banners }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const goToSlide = (index) => setCurrentSlide(index);
  const goToPrev = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % banners.length);

  return (
    <section className="hero">
      <div className="hero-slider" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
        {banners.map((banner) => (
          <div key={banner.id} className="hero-slide">
            <img src={banner.image} alt={banner.title} loading="eager" />
            <div className="hero-overlay"></div>
          </div>
        ))}
      </div>

      <button className="hero-nav prev" onClick={goToPrev}>
        <ChevronLeft size={30} />
      </button>
      <button className="hero-nav next" onClick={goToNext}>
        <ChevronRight size={30} />
      </button>

      <div className="hero-dots">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

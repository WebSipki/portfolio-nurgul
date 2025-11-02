import { useState, useEffect } from "react";
import "./Accueil.css";

const heroImages = [
  {
    src: "https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg",
    alt: "Team Meeting",
  },
  {
    src: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
    alt: "Working on Laptop",
  },
  {
    src: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    alt: "Modern Office",
  },
];

function Accueil() {
  const [current, setCurrent] = useState(0);

  // Otomatik slider
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000); // 4 saniye
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Bienvenue chez WebSipki 🌟</h1>
        <p>Créons ensemble votre site web moderne et responsive</p>
        <button onClick={() => window.location.href = "/services"}>
          Nos Services
        </button>
      </div>

      <div className="hero-images">
        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={index === current ? "active" : ""}
          />
        ))}

        {/* Slider Buttons */}
        <button className="prev" onClick={prevSlide}>
          &#10094;
        </button>
        <button className="next" onClick={nextSlide}>
          &#10095;
        </button>

        {/* Slider Dots */}
        <div className="slider-dots">
          {heroImages.map((_, index) => (
            <span
              key={index}
              className={index === current ? "dot active" : "dot"}
              onClick={() => goToSlide(index)}
            ></span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Accueil;

import banner1 from "../assets/banners/banner1.png";
import banner2 from "../assets/banners/banner2.png";
import banner3 from "../assets/banners/banner3.png";
import banner4 from "../assets/banners/banner4.png";
import banner5 from "../assets/banners/banner5.png";

import { useState, useEffect } from "react";

const slides = [
  {
    image: banner1,
    title: "Elegant Wall Art",
    subtitle: "Make Your Space Beautiful",
  },
  {
    image: banner2,
    title: "Modern Wall Decor",
    subtitle: "Designed for Your Home",
  },
  {
    image: banner3,
    title: "Artistic Living",
    subtitle: "Create Your Own Style",
  },
  {
    image: banner4,
    title: "Premium Interiors",
    subtitle: "Beautiful Everyday Living",
  },
  {
    image: banner5,
    title: "Timeless Collection",
    subtitle: "Decorate with Elegance",
  },
];

function Banner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((previous) => (previous + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-carousel">
      <div className="carousel-stage">
        {slides.map((slide, index) => {
          const position =
            (index - active + slides.length) % slides.length;

          let positionClass = "carousel-hidden";

          if (position === 0) positionClass = "carousel-center";
          if (position === 1) positionClass = "carousel-right";
          if (position === 2) positionClass = "carousel-right-far";
          if (position === 3) positionClass = "carousel-left-far";
          if (position === 4) positionClass = "carousel-left";

          return (
            <div
              key={index}
              className={`carousel-card ${positionClass}`}
            >
              <img src={slide.image} alt={slide.title} />

              {position === 0 && (
                <div className="main-card-content">
                  <span>OLIKH EXCLUSIVE</span>
                  <h2>{slide.title}</h2>
                  <p>{slide.subtitle}</p>

                  <a href="#shop">
                    Explore Collection →
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Slider Pagination */}
      <div className="carousel-bottom">
        <div className="carousel-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={active === index ? "active-dot" : ""}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Banner;

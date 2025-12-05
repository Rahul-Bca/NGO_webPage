import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "./OurImpact.css";

function OurImpact() {
  const [slidesToShow, setSlidesToShow] = useState(3);

  // Detect width for responsiveness
  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 600) {
        setSlidesToShow(1);
      } else if (window.innerWidth < 992) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    updateSlides();
    window.addEventListener("resize", updateSlides);

    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  const images = [
    "/image/impactpic/impact1.jpg",
    "/image/impactpic/impact2.png",
    "/image/impactpic/impact3.png",
    "/image/impactpic/impact4.jpg",
    "/image/impactpic/impact5.jpeg",
    "/image/impactpic/impact6.jpg",
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: false,
    arrows: false, // Invisible arrows (same as you wanted)
  };

  return (
    <section className="tb-section">
      <div className="tb-header">
        <h2>Our Impact</h2>
        <p>
          providing education, healthcare, nutrition, and support that empowers vulnerable children to grow, thrive, and build brighter futures.
        </p>
      </div>

      <div className="tb-slider-wrapper">
        <Slider key={slidesToShow} {...settings}>
          {images.map((img, i) => (
            <div className="tb-card" key={i}>
              <img src={img} alt="business" />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default OurImpact;

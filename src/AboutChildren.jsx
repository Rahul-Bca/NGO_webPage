import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "./AboutChildren.css";

function AboutChildren() {
  const [slidesToShow, setSlidesToShow] = useState(3);

  // 🔥 FIX: Detect width on load + resize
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

  const cards = [
    {
      title: "Access to Education",
      desc: "We ensure every child has the opportunity to attend school and gain knowledge for a brighter future.",
    },
    {
      title: "Health & Nutrition",
      desc: "Providing medical support and nutritious meals to keep children healthy and active.",
    },
    {
      title: "Safe Environment",
      desc: "Creating safe spaces where children can grow, play, and learn without fear.",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: slidesToShow,   // 🔥 FIX
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
  };

  return (
    <section className="children-section">
      {/* Heading above banner */}
      <div className="children-heading">
        <h1>About Children</h1>
        <p>Every child deserves a better future.</p>
      </div>

      {/* Banner */}
      <div className="children-banner"></div>

      {/* Cards */}
      <div className="children-cards">
        <Slider key={slidesToShow} {...settings}>
          {cards.map((card, index) => (
            <div className="children-card" key={index}>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default AboutChildren;

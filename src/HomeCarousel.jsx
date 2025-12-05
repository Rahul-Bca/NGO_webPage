import React from "react";
import { useState } from "react";
import { Carousel, Button } from "react-bootstrap";
import "./HomeCarousel.css";

function HomeCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };
  return (
    <div className="ms-carousel-wrapper">
      <Carousel
        activeIndex={index}
        onSelect={handleSelect}
        controls={false}
        indicators={false}
        interval={paused ? null : 2000}
        fade
      >
        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner/banner-01.png" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner/banner-02.jpg" />
        </Carousel.Item>

        <Carousel.Item>
          <img className="d-block w-100 ms-carousel-img" src="/image/banner/banner-03.jpg" />
        </Carousel.Item>
      </Carousel>

      {/* --- CUSTOM MICROSOFT CONTROLS --- */}
      <div className="ms-controls">

        {/* Pause / Play */}
        <button className="ms-icon" onClick={() => setPaused(!paused)}>
          {paused ? "▶️" : "⏸️"}
        </button>

        {/* Previous */}
        <button
          className="ms-icon"
          onClick={() => setIndex(index === 0 ? 2 : index - 1)}
        >
          ‹
        </button>

        {/* Indicators */}
        <div className="ms-indicators">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={i === index ? "dot active-dot" : "dot"}
              onClick={() => setIndex(i)}
            ></span>
          ))}
        </div>

        {/* Next */}
        <button
          className="ms-icon"
          onClick={() => setIndex(index === 2 ? 0 : index + 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default HomeCarousel;

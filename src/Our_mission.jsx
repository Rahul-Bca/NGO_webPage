import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "./Our_mission.css";

function Our_mission() {
  const [slidesToShow, setSlidesToShow] = useState(3);

  // 🔥 FIX: On load + resize, set correct slide count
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

  const team = [
    {
      img: "/image/aboutpic/education.jpg",
      desc: "We provide free and quality education to underprivileged children for a better future.",
    },
    {
      img: "/image/aboutpic/health.jpg",
      desc: "We ensure better health and hygiene for every child through regular check-ups and awareness.",
    },
    {
      img: "/image/aboutpic/labour_child.jpg",
      desc: "We work to end child labour and help children return to school for a brighter future.",
    },
    {
      img: "/image/aboutpic/play_child.jpg",
      desc: "We promote fun, creativity, and learning through sports and recreational activities",
    },
    {
      img: "/image/aboutpic/food_child.jpg",
      desc: "We provide nutritious meals to ensure every child grows healthy and strong",
    },
    {
      img: "/image/aboutpic/child-protection.jpg",
      desc: "We provide a safe and caring environment to protect every child from abuse and neglect.",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 900,
    slidesToShow: slidesToShow, // 🔥 FIX HERE
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
  };

  return (
    <section className="about-section">
      <h2 className="about-title">Our Mission</h2>

      <div className="about-slider-container">
        <Slider key={slidesToShow} {...settings}>
          {team.map((member, index) => (
            <div className="about-card" key={index}>
              <img src={member.img} className="about-img" />
              <p>{member.desc}</p>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default Our_mission;

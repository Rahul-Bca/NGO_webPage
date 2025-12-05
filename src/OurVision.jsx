import React from "react";
import "./OurVision.css";

function OurVision() {
    return (
        <section className="vision-section">
            <h2 className="vision-title">Our Vision</h2>

            <div className="vision-row">
                {/* Left Card - Image Only */}
                <div className="vision-card image-card">
                    <img
                        src="/image/aboutpic/our-vision.png"
                        alt="Empowering Children"
                        className="vision-img"
                    />
                </div>

                {/* Right Card - Content Only */}
                <div className="vision-card text-card">
                    <div className="vision-content">
                        <h3>Empowering Every Child</h3>
                        <p>
                            Our vision is to create a world where every child is educated, healthy, safe, and free from exploitation. We dream of a happy childhood for every child — full of learning, love, and opportunities. We aim to build a future where no child suffers from hunger, illness, or neglect, and to empower every child to reach their full potential through education, care, and protection.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OurVision;

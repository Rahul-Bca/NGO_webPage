import React from "react";
import "./StoriesImpact.css";

function StoriesImpact() {
  return (
    <section className="know-section">
      
      <h2 className="know-title">Stories of Impact</h2>

      <div className="know-container">

        {/* LEFT SIDE IMAGE */}
        <div className="know-left">
          <img
            src="/image/storyngo.jpg"
            alt="Impact Story"
            className="impact-img"
          />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="know-right">
          <p>
            Thousands of children have been empowered through access to education, proper healthcare, nutritious food, and a safe environment. Each story is a powerful journey—from uncertainty and struggles to hope, confidence, and new opportunities. Through our continuous support, children who once faced barriers are now learning, growing, dreaming bigger, and shaping a brighter future for themselves and their communities. Their transformation is not just a change—it is an inspiration that drives our mission forward every single day.
          </p>
        </div>

      </div>
    </section>
  );
}

export default StoriesImpact;

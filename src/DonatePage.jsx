import React from "react";
import "./DonatePage.css";

const DonatePage = () => {
  return (
    <div className="donate-container">

      {/* Heading Section */}
      <div className="donate-heading">
        <h1>Support a Child, Change a Life</h1>
        <p>
          Your contribution helps us provide education, food, healthcare & a safe environment for underprivileged children.
        </p>
      </div>

      {/* Banner Image Section */}
      <div className="donate-banner">

        {/* Transparent Card */}
        <div className="donate-card">
          <h2>Make a Donation</h2>

          <form>
            <label>Full Name</label>
            <input type="text" placeholder="Enter Full Name" required />

            <label>Nationality</label>
            <select required>
              <option value="">Select Nationality</option>
              <option>India</option>
              <option>Nepal</option>
              <option>Bangladesh</option>
              <option>Sri Lanka</option>
              <option>Other</option>
            </select>

            <label>Donation Amount (₹)</label>
            <input type="number" placeholder="Enter Amount" required />

            <button type="submit">Donate Now</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonatePage;

import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img
  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80"
  alt="Dental Clinic"
/>
        </div>

        <div className="about-content">
          <p className="about-tag">✦ ABOUT US</p>
          <h2>We Provide The Best Dental Care</h2>

          <p className="about-text">
            Our clinic is dedicated to providing high-quality dental care with
            advanced technology and experienced professionals. We focus on
            patient comfort, hygiene, and long-lasting results for every patient.
          </p>

          <div className="about-features">
            <div className="feature">
              <span>✔</span>
              <p>Modern Equipment</p>
            </div>

            <div className="feature">
              <span>✔</span>
              <p>Qualified Doctors</p>
            </div>

            <div className="feature">
              <span>✔</span>
              <p>Comfortable Clinic</p>
            </div>

            <div className="feature">
              <span>✔</span>
              <p>Emergency Service</p>
            </div>
          </div>

          <button className="about-btn">Learn More</button>
        </div>
      </div>
    </section>
  );
}

export default About;
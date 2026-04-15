import React from "react";
import "./ContactSection.css";

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-top">
          <p className="contact-tag">✦ CONTACT US</p>
          <h2>
            SmileCare Cosmetic <br />
            <span>& Implant Dental Group</span>
          </h2>
          <p className="contact-subtext">
            Get in touch with our team to schedule your visit, ask questions,
            or learn more about our dental services.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <div>
                <h3>Find us</h3>
                <p>(818) 990-4121</p>
                <p>info@smilecare.com</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Location</h3>
                <p>4955 Van Nuys Blvd.</p>
                <p>Sherman Oaks, CA 91403</p>
                <p>Suite 520</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-icon">🕒</div>
              <div>
                <h3>Opening Hours</h3>
                <p>Monday 8am - 5pm</p>
                <p>Tuesday 9am - 6pm</p>
                <p>Wednesday 9am - 6pm</p>
                <p>Thursday 9am - 6pm</p>
                <p>Friday 8am - 5pm</p>
              </div>
            </div>
          </div>

          <div className="contact-map">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
              alt="Clinic location"
            />
            <div className="map-overlay-card">
              <h4>SmileCare</h4>
              <p>Dental Clinic</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
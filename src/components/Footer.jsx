import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-left">
          <p>
            North Hollywood and surrounding cities since 1996. Our dentists are
            leaders in their specialty, and provide state-of-the-art dental
            treatment for you and your family. Working as a team, we provide
            integrated dental care for a healthier life.
          </p>
        </div>

        {/* MIDDLE */}
        <div className="footer-middle">
          <h4>About Us</h4>
          <ul>
            <li>Specialties</li>
            <li>Team</li>
            <li>Reviews</li>
            <li>FAQ</li>
            <li>Gallery</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-right">
          <h4>Booking</h4>
          <ul>
            <li>Patient Forms</li>
            <li>Make an Appointment →</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 SharmanOaks. All rights reserved.</p>

        <div className="cards">
          <img src="/visa.png" alt="visa" />
          <img src="/mastercard.png" alt="mastercard" />
          <img src="/amex.png" alt="amex" />
          <img src="/discover.png" alt="discover" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
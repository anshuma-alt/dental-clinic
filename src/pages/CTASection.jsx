import React from "react";
import "./CTASection.css";

const headingLine1 = ["Dental", "Care", "That", "Builds"];
const headingLine2 = ["Confidence", "in", "Every", "Smile"];

function CTASection() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <div className="cta-overlay">
          <div className="cta-content">
            <h2 className="cta-title">
              <div className="line">
                {headingLine1.map((word, index) => (
                  <span
                    key={index}
                    className="word"
                    style={{ animationDelay: `${index * 0.18}s` }}
                  >
                    {word}
                  </span>
                ))}
              </div>

              <div className="line italic-line">
                {headingLine2.map((word, index) => (
                  <span
                    key={index}
                    className="word"
                    style={{ animationDelay: `${0.8 + index * 0.18}s` }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </h2>

            <p className="cta-description fade-up">
              Professional cleanings, cosmetic treatments, and personalized
              dental care designed to keep your smile healthy and natural.
            </p>
          </div>

          <div className="cta-bottom-bar slide-up">
            <h3>
              Need a checkup or <br />
              smile upgrade?
            </h3>

            <button>Book Appointment</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
import React, { useState } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "How long does it take to build a website?",
    answer:
      "The timeline depends on the complexity and requirements. Typically, it takes 2-4 weeks for a complete dental website.",
  },
  {
    question: "Do you offer custom websites or use templates?",
    answer:
      "We provide fully customized solutions tailored to your clinic’s needs and branding.",
  },
  {
    question: "What’s included in your dental services?",
    answer:
      "We offer cleaning, root canal, braces, implants, cosmetic dentistry, and more.",
  },
  {
    question: "How does the appointment system work?",
    answer:
      "Patients can book appointments online or by calling the clinic directly.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes, we can redesign and upgrade your existing dental website with modern UI/UX.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply contact us through the form or call us to schedule your first consultation.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        {/* LEFT TEXT */}
        <div className="faq-left">
          <p className="faq-tag">✦ FAQ</p>
          <h2>
            Got questions? We’ve <span>Got Answers.</span>
          </h2>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="faq-right">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h4>{item.question}</h4>
                <span>{activeIndex === index ? "−" : "+"}</span>
              </div>

              {activeIndex === index && (
                <p className="faq-answer">{item.answer}</p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
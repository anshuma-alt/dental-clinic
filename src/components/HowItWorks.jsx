import React from "react";
import { motion } from "framer-motion";
import "./HowItWorks.css";
import { FaCalendarCheck, FaUserMd, FaFileAlt, FaSmile } from "react-icons/fa";

const steps = [
  {
    icon: <FaCalendarCheck />,
    step: "Step 01",
    title: "Book Your Visit",
    desc: "Schedule your appointment in just a few simple steps.",
  },
  {
    icon: <FaUserMd />,
    step: "Step 02",
    title: "Meet Your Dentist",
    desc: "Get a personalized consultation and clear guidance.",
  },
  {
    icon: <FaFileAlt />,
    step: "Step 03",
    title: "Personalized Treatment Plan",
    desc: "A custom plan designed around your needs and comfort.",
  },
  {
    icon: <FaSmile />,
    step: "Step 04",
    title: "Smile With Confidence",
    desc: "Enjoy lasting results and a healthier, brighter smile.",
  },
];

function HowItWorks() {
  return (
    <section className="how-section">
      <div className="how-header">
        <span>HOW IT WORKS</span>
        <h2>
          Get your care in just <em>4-simple steps</em>
        </h2>
        <p>
          Get started with personalized dental care designed around your
          comfort, needs, and long-term oral health.
        </p>
      </div>

      <div className="how-grid">
        {steps.map((item, index) => (
          <motion.div
            key={index}
            className="how-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className="icon-box">{item.icon}</div>

            <span className="step">{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
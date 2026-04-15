import React, { useRef, useState } from "react";
import "./BeforeAfter.css";

function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = (x / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, percent)));
  };

  const handleMouseDown = (e) => {
    setDragging(true);
    updatePosition(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handleMouseUp = () => setDragging(false);

  const handleTouchStart = (e) => {
    setDragging(true);
    updatePosition(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!dragging) return;
    updatePosition(e.touches[0].clientX);
  };

  const handleTouchEnd = () => setDragging(false);

  return (
    <section className="ba-section">
      <div
        className="ba-container"
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Base image */}
        <img
          src="/images/after.jpg"
          alt="After"
          className="ba-image"
          draggable="false"
        />

        {/* Cropped reveal image */}
        <div
          className="ba-overlay"
          style={{ width: `${position}%` }}
        >
          <img
            src="/images/before.jpg"
            alt="Before"
            className="ba-image ba-overlay-image"
            draggable="false"
          />
        </div>

        {/* Divider + handle */}
        <div className="ba-divider" style={{ left: `${position}%` }}>
          <button
            type="button"
            className="ba-handle"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          >
            ‹ ›
          </button>
        </div>

        <span className="ba-label ba-before">Before</span>
        <span className="ba-label ba-after">After</span>
      </div>
    </section>
  );
}

export default BeforeAfter;
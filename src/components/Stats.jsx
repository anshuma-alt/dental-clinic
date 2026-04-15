import { useEffect, useRef, useState } from "react";

function CountUp({
  end,
  duration = 2000,
  suffix = "",
  decimals = 0,
  startAnimation = false,
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    let startTime;
    let animationFrame;

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const currentValue = end * progress;
      setCount(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, startAnimation]);

  return (
    <span>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

function Stats() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.35,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stat-card">
        <h2>
          <CountUp end={93} suffix="%" startAnimation={startCount} />
        </h2>
        <p>Patient Satisfaction</p>
      </div>

      <div className="stat-card">
        <h2>
          <CountUp end={22} suffix=" k+" startAnimation={startCount} />
        </h2>
        <p>Happy Patients</p>
      </div>

      <div className="stat-card">
        <h2>
          <CountUp end={4.5} decimals={1} startAnimation={startCount} />
        </h2>
        <p>Google Rating</p>
      </div>

      <div className="stat-card">
        <h2>
          <CountUp end={11} startAnimation={startCount} />
        </h2>
        <p>Expert Dentists</p>
      </div>
    </section>
  );
}

export default Stats;
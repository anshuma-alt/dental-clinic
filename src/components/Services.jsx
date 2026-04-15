import { Link } from "react-router-dom";
import servicesData from "../data/servicesData";

function Services() {
  return (
    <section className="services-section">
      <div className="services-top">
        <p className="services-tag">✦ SUSTAINABLE SERVICES</p>
        <h2>
          Comprehensive Dental Care
          <br />
          for a <span>Healthier Smile</span>
        </h2>
        <p className="services-subtext">
          From preventive checkups to advanced cosmetic treatments, our team
          provides modern dentistry tailored to your needs.
        </p>
      </div>

      <div className="services-layout">
        {servicesData.map((service) => (
          <div className="service-item" key={service.slug}>
            <h3>{service.title}</h3>
            <p>{service.short}</p>

            <div className="service-image-wrap">
              <img src={service.image} alt={service.title} />
              <Link to={`/services/${service.slug}`} className="service-arrow">
                ↗
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
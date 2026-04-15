import { Link, useParams } from "react-router-dom";
import servicesData from "../data/servicesData";

function ServiceDetails() {
  const { slug } = useParams();
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return (
      <section className="service-details-page">
        <div className="service-details-container">
          <h1>Service not found</h1>
          <Link to="/services" className="back-services-btn">
            ← Back to Services
          </Link>
        </div>
      </section>
    );
  }

  const relatedServices = servicesData
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  return (
    <section className="service-details-page">
      <div className="service-details-container">
        <Link to="/services" className="back-services-btn">
          ← Back to Services
        </Link>

        <div className="service-details-hero">
          <div className="service-details-text">
            <p className="details-tag">✦ DENTAL SERVICE</p>
            <h1>{service.title}</h1>
            <p className="service-details-desc">{service.description}</p>

            <div className="service-details-actions">
              <Link to="/appointment" className="details-primary-btn">
                Book Appointment
              </Link>

              <Link to="/contact" className="details-secondary-btn">
                Contact Clinic
              </Link>
            </div>
          </div>

          <div className="service-details-image-wrap">
            <img src={service.image} alt={service.title} />
          </div>
        </div>

        <div className="service-details-grid">
          <div className="details-card">
            <h3>Key Benefits</h3>
            <ul>
              {service.benefits?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="details-card">
            <h3>Treatment Process</h3>
            <ul>
              {service.process?.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="related-services">
          <div className="related-header">
            <p className="details-tag">✦ RELATED SERVICES</p>
            <h2>Explore More Treatments</h2>
          </div>

          <div className="related-services-grid">
            {relatedServices.map((item) => (
              <div className="related-service-card" key={item.slug}>
                <img src={item.image} alt={item.title} />
                <div className="related-service-content">
                  <h4>{item.title}</h4>
                  <p>{item.short}</p>
                  <Link
                    to={`/services/${item.slug}`}
                    className="related-service-link"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ServiceDetails;
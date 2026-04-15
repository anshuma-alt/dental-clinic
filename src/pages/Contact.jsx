function Contact() {
  return (
    <section className="contact-page">
      <div className="contact-container">
        <div className="contact-top">
          <p className="contact-tag">✦ CONTACT US</p>
          <h1>Let’s Talk About Your Smile</h1>
          <p className="contact-subtext">
            Reach out to our clinic for appointments, treatment guidance, or any
            questions about your dental care.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>Visit Our Clinic</h3>
            <p>123 Smile Street, Bhopal, Madhya Pradesh, India</p>
          </div>

          <div className="contact-card">
            <h3>Call Us</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-card">
            <h3>Email Us</h3>
            <p>hello@smilecare.com</p>
          </div>

          <div className="contact-card">
            <h3>Working Hours</h3>
            <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
          </div>
        </div>

        <div className="contact-form-wrap">
          <div className="contact-form-box">
            <h2>Send a Message</h2>

            <form className="contact-form">
              <div className="contact-form-grid">
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Your Email" />
                <input type="tel" placeholder="Phone Number" />
                <input type="text" placeholder="Subject" />
              </div>

              <textarea placeholder="Write your message here"></textarea>

              <button type="submit" className="contact-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
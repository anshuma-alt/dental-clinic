import { useState } from "react";
import servicesData from "../data/servicesData";

function Appointment() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Appointment request submitted!");

    setForm({
      name: "",
      email: "",
      phone: "",
      service: "",
      date: "",
      message: "",
    });
  };

  return (
    <section className="appointment-page">
      <div className="appointment-container">
        <h1>Book an Appointment</h1>
        <p className="appointment-sub">
          Schedule your visit with our expert dentists for a comfortable and
          personalized experience.
        </p>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-grid">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              {servicesData.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="message"
            placeholder="Additional Notes (optional)"
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit" className="appointment-btn">
            Confirm Appointment
          </button>
        </form>
      </div>
    </section>
  );
}

export default Appointment;
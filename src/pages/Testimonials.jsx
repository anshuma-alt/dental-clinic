import googleIcon from "../assets/google.png";
import React from "react";
import "./Testimonials.css";

const testimonialsData = [
    {
        id: 1,
        name: "Aarav Sharma",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        review:
            "The treatment was smooth and comfortable. The doctors were very polite and explained every step clearly.",
    },
    {
        id: 2,
        name: "Priya Mehta",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        review:
            "Very clean clinic and professional staff. I felt relaxed throughout my dental procedure and loved the results.",
    },
    {
        id: 3,
        name: "Rohan Verma",
        image: "https://randomuser.me/api/portraits/men/45.jpg",
        review:
            "Excellent service and modern equipment. I would definitely recommend this clinic for quality dental care.",
    },
    {
        id: 4,
        name: "Sneha Kapoor",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        review:
            "Amazing experience. The team was friendly, supportive, and made my smile treatment feel stress-free.",
    },
    {
        id: 5,
        name: "Kunal Joshi",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        review:
            "From consultation to treatment, everything was handled perfectly. The clinic atmosphere is calm and welcoming.",
    },
    {
        id: 6,
        name: "Neha Singh",
        image: "https://randomuser.me/api/portraits/women/65.jpg",
        review:
            "I had a wonderful experience here. The dentists are highly skilled and the service feels truly patient-focused.",
    },
];

function Testimonials() {
    return (
        <section className="testimonials-section" id="testimonials">
            <div className="testimonials-container">
                <div className="testimonials-header">
                    <p className="testimonials-tag">✦ TESTIMONIALS</p>
                    <h2>
                        Our Happy <span>Clients Say</span>
                    </h2>
                    <p className="testimonials-subtext">
                        Real experiences from patients who trust us with their smiles and
                        long-term dental care.
                    </p>
                </div>

                <div className="testimonials-grid">
                    {testimonialsData.map((item) => (
                        <div className="testimonial-card" key={item.id}>
                            <div className="testimonial-top">
                                <img src={item.image} alt={item.name} />
                                <div>
                                    <h4>{item.name}</h4>
                                    <div className="testimonial-stars">★★★★★</div>
                                </div>
                            </div>

                            <p className="testimonial-review">“{item.review}”</p>

                            <div className="testimonial-footer">
                                <div className="google-icon">
  <img src={googleIcon} alt="Google" />
</div>
                                <div>
                                    <span>Posted on google</span>
                                    <h5>Google</h5>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Testimonials;

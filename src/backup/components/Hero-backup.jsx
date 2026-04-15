import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero-shell">
      <div className="hero-bg-shape shape-one"></div>
      <div className="hero-bg-shape shape-two"></div>

      <div className="hero">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="exp"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            15+ Years of experience
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Dentists Who <br />
            <span>Bring a Smile</span>
          </motion.h1>

          <motion.p
            className="desc"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            Welcome to our modern dental clinic. We create calm, trust-first
            dental experiences with expert treatment and friendly care for every
            patient.
          </motion.p>

          <motion.button
            className="start-btn"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started Now
          </motion.button>

          <motion.div
            className="customers"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            <div className="avatars">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="customer 1"
              />
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="customer 2"
              />
              <img
                src="https://randomuser.me/api/portraits/women/68.jpg"
                alt="customer 3"
              />
            </div>

            <div>
              <h3>24K</h3>
              <p>Happy Customers</p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-right hover-area"
          initial={{ opacity: 0, x: 40, scale: 1.05 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <motion.div
            className="hero-image-wrap"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1000&q=80"
              alt="Dental Clinic"
              className="hero-image"
            />
          </motion.div>

          <div className="floating-card doctor-card">
            <div className="doctor-card-image">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80"
                alt="Doctor"
              />
            </div>

            <div className="doctor-card-text">
              <h4>Dr. John Smith</h4>
              <p>DDS - Orthodontist</p>
            </div>
          </div>

          <div className="floating-card treatment-card">
            <h4>
              Modern <span>Treatments</span>
            </h4>

            <div className="treatment-content">
              <p>
                We use the latest technology for painless and effective dental
                solutions.
              </p>

              <img
                src="https://cdn-icons-png.flaticon.com/512/2966/2966480.png"
                alt="Dental tools"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
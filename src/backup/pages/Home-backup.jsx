import Hero from "../components/Hero";
import Services from "../components/Services";
import Stats from "../components/Stats";
import HowItWorks from "../components/HowItWorks";
import BeforeAfter from "../components/BeforeAfter";
import About from "./About";
import Dentists from "./Dentists";
import Testimonials from "./Testimonials";
import FAQ from "./FAQ";
import ContactSection from "./ContactSection";
import CTASection from "./CTASection";

function Home() {
  return (
    <main className="home-page">
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <BeforeAfter />
      <About />
      <Dentists />
      <Testimonials />
      <FAQ />
      <ContactSection />
      <CTASection />

      
    </main>
  );
}

export default Home;
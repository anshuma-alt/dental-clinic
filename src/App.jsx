import Services from "./components/Services";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesPage from "./pages/ServicesPage";
import Dentists from "./pages/Dentists";

import ServiceDetails from "./pages/ServiceDetails";
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";



function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
       <Route path="/services" element={<Services />} />
        <Route path="/dentists" element={<Dentists />} />
        
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact" element={<Contact />} />

        
      </Routes>
       <Footer />
    </>
  );
}

export default App;
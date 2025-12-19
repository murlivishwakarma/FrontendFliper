

import Navbar from "../components/NavBar";
import Hero from "../components/Hero";
import Intro from "../components/Intro";
import Features from "../components/Features";
import Collage from "../components/Collage";
import About from "../components/About";
import Projects from "../components/Projects";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer"




const LandingPage = () => {
  return (
    <div className="font-sans antialiased text-gray-700 bg-white min-h-screen">
      <Navbar />
      <Hero />
      <Intro />
      <Features />
      <Collage />
      <About />
      <Projects />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default LandingPage;

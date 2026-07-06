import Layout from "../components/Layout";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Services from "../components/Services";
import Projects from "../components/Projects";
import WhyUs from "../components/WhyUs";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <Layout transparentNav>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <WhyUs />
      <Testimonials />
      <Contact />
    </Layout>
  );
}

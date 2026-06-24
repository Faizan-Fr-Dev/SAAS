import "./App.css";
import { NavbarDemo } from "./components/NavbarDemo";
import { BackgroundRippleEffectDemo } from "./components/BackgroundRippleEffectDemo";
import { FeaturesSectionDemo } from "./components/FeaturesSectionDemo";
import { CardHoverEffectDemo } from "./components/CardHoverEffectDemo";
import { AnimatedTestimonialsDemo } from "./components/AnimatedTestimonialsDemo";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white overflow-x-hidden">
      <NavbarDemo />

      <main className="flex-grow scroll-smooth">
        <section className="relative min-h-screen">
          <BackgroundRippleEffectDemo />
        </section>

        <section id="features" className="py-20 features">
          <FeaturesSectionDemo />
        </section>

        <section id="pricing" className="py-20 bg-black pricing">
          <h2 className="text-center text-4xl font-bold text-white mb-12">
            Our Pricing Plans
          </h2>
          <CardHoverEffectDemo />
        </section>

        <section id="testimonials" className="py-20 bg-neutral-950 testimonials">
          <h2 className="text-center text-4xl font-bold text-white mb-12">
            Testimonials
          </h2>
          <AnimatedTestimonialsDemo />
        </section>

        <section id="contact" className="py-32 bg-black contact">
          <ContactSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

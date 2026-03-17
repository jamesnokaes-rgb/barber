import { motion } from "framer-motion";
import heroImg from "@/assets/hero-barbershop.jpg";

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImg} alt="Luxury barber shop interior" className="w-full h-full object-cover" />
      <div className="absolute inset-0" style={{ background: "var(--dark-overlay)" }} />
    </div>

    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-4"
      >
        Premium Grooming Experience
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-foreground mb-6"
      >
        Where Style
        <br />
        <span className="text-gold-gradient">Meets Craft</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="font-body text-lg text-muted-foreground max-w-xl mx-auto mb-8"
      >
        Experience the art of traditional barbering with a modern touch. Precision cuts, hot towel shaves, and impeccable style.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a href="#contact" className="bg-primary text-primary-foreground px-8 py-3 font-body text-sm tracking-widest uppercase hover:opacity-90 transition-opacity">
          Book Appointment
        </a>
        <a href="#services" className="border border-primary text-primary px-8 py-3 font-body text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
          Our Services
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

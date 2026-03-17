import { motion } from "framer-motion";
import { Scissors, SprayCan, Sparkles, Crown } from "lucide-react";

const services = [
  { icon: Scissors, title: "Classic Cut", price: "$35", desc: "Precision haircut with consultation, shampoo, and styled finish." },
  { icon: Crown, title: "Signature Fade", price: "$45", desc: "Expert skin fade or taper with detailed line work and styling." },
  { icon: SprayCan, title: "Hot Towel Shave", price: "$40", desc: "Traditional straight razor shave with hot towels and balm." },
  { icon: Sparkles, title: "The Full Experience", price: "$75", desc: "Haircut, shave, beard trim, facial treatment, and scalp massage." },
];

const ServicesSection = () => (
  <section id="services" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">What We Offer</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Our Services</h2>
        <div className="divider-gold w-16 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-card border border-border p-8 text-center group hover:border-primary transition-colors"
          >
            <s.icon className="w-8 h-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="font-display text-xl font-semibold text-foreground mb-1">{s.title}</h3>
            <p className="text-primary font-display text-2xl font-bold mb-3">{s.price}</p>
            <p className="font-body text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;

import { motion } from "framer-motion";
import barberAction from "@/assets/barber-action.jpg";
import barberTools from "@/assets/barber-tools.jpg";

const AboutSection = () => (
  <section id="about" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img src={barberAction} alt="Barber at work" className="w-full aspect-[4/5] object-cover" />
          <img
            src={barberTools}
            alt="Barber tools"
            className="absolute -bottom-8 -right-8 w-48 h-48 object-cover border-4 border-background shadow-lg hidden md:block"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Our Story</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Craftsmanship<br />Since 2012
          </h2>
          <div className="divider-gold w-16 mb-6" />
          <p className="font-body text-muted-foreground mb-4 leading-relaxed">
            At Blade & Co., we believe a great haircut is more than just grooming — it's an experience. Founded over a decade ago, our shop blends old-school barbering traditions with contemporary style.
          </p>
          <p className="font-body text-muted-foreground mb-8 leading-relaxed">
            Every barber on our team is a master of their craft, trained in classic techniques and modern trends. From a sharp fade to a luxurious hot towel shave, we take pride in making every client look and feel their best.
          </p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { num: "12+", label: "Years" },
              { num: "25K+", label: "Clients" },
              { num: "5", label: "Barbers" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-3xl font-bold text-primary">{stat.num}</p>
                <p className="font-body text-xs tracking-widest uppercase text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

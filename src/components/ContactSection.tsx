import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Get In Touch</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Book Your Visit</h2>
        <div className="divider-gold w-16 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {[
            { icon: MapPin, title: "Location", lines: ["742 Evergreen Terrace", "Brooklyn, NY 11201"] },
            { icon: Phone, title: "Contact", lines: ["(555) 123-4567", "info@bladeandco.com"] },
            { icon: Clock, title: "Hours", lines: ["Mon–Fri: 9am – 8pm", "Sat–Sun: 10am – 6pm"] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="flex gap-4">
              <div className="w-12 h-12 bg-secondary flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{title}</h3>
                {lines.map((l) => (
                  <p key={l} className="font-body text-sm text-muted-foreground">{l}</p>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-secondary border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full bg-secondary border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <select className="w-full bg-secondary border border-border px-4 py-3 font-body text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors">
            <option>Select Service</option>
            <option>Classic Cut</option>
            <option>Signature Fade</option>
            <option>Hot Towel Shave</option>
            <option>The Full Experience</option>
          </select>
          <textarea
            rows={4}
            placeholder="Additional notes..."
            className="w-full bg-secondary border border-border px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
          />
          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-3 font-body text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Request Appointment
          </button>
        </motion.form>
      </div>
    </div>
  </section>
);

export default ContactSection;

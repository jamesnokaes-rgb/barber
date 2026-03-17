import { motion } from "framer-motion";
import heroImg from "@/assets/hero-barbershop.jpg";
import barberAction from "@/assets/barber-action.jpg";
import barberTools from "@/assets/barber-tools.jpg";

const images = [
  { src: heroImg, alt: "Shop interior", span: "md:col-span-2 md:row-span-2" },
  { src: barberAction, alt: "Precision cut", span: "" },
  { src: barberTools, alt: "Professional tools", span: "" },
];

const GallerySection = () => (
  <section id="gallery" className="py-24 bg-secondary">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <p className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-3">Our Work</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Gallery</h2>
        <div className="divider-gold w-16 mx-auto mt-6" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`overflow-hidden group ${img.span}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover aspect-square group-hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;

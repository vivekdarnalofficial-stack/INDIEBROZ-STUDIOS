import { motion } from "motion/react";
import { SlidersHorizontal, Headphones, Mic } from "lucide-react";

const services = [
  {
    icon: <Headphones size={32} className="text-[#dca570]" />,
    title: "Music Production",
    description: "From a simple voice memo to a fully arranged track, we build the music around your vision.",
  },
  {
    icon: <SlidersHorizontal size={32} className="text-[#dca570]" />,
    title: "Mixing & Mastering",
    description: "Achieve clarity, punch, and width, followed by the final polish to ensure your song translates perfectly across all platforms.",
  },
  {
    icon: <Mic size={32} className="text-[#dca570]" />,
    title: "Vocal Tuning & Editing",
    description: "Natural or stylized pitch correction and precise timing adjustments for flawless vocals.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Our <span className="text-[#dca570]">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Professional audio services tailored to elevate your sound to the next level.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111] p-8 rounded-2xl border border-zinc-800 hover:border-[#dca570]/50 transition-colors group"
            >
              <div className="mb-6 p-4 bg-black rounded-xl inline-block group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

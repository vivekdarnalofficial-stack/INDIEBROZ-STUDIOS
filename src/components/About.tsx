import { motion } from "motion/react";
import { MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] rounded-3xl overflow-hidden bg-zinc-900"
          >
            <img
              src="/profile.jpg"
              alt="Vivek Darnal playing guitar"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
              Meet <span className="text-[#dca570]">Vivek Darnal</span>
            </h2>
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <p className="text-sm md:text-base text-white font-medium tracking-[0.2em] uppercase">
                Music Producer, Mix Engineer
              </p>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 tracking-wider uppercase">
                <MapPin size={14} />
                <p>Assam, India</p>
              </div>
            </div>
            
            <div className="space-y-4 text-lg text-gray-400 leading-relaxed">
              <p>
                Born in Assam, India, he began his musical journey as a singer before expanding his skills into music production. He later founded Indiebroz Studios, where he offers music production, mixing, and mastering services to support aspiring artists, producers, and singers.
              </p>
              <p>
                With the ability to work across multiple genres—including hip-hop, pop, EDM, and drill—he brings versatility and creativity to every project. With over 8 years of experience in the music industry, he is passionate about his craft and focused on delivering high-quality sound.
              </p>
              <p>
                In his tracks, you can feel the fusion of Northeast influences blended with modern sounds, giving his music a unique identity.
              </p>
              <p>
                At Indiebroz Studios, the focus is on turning your musical vision into reality with clean sound and a creative touch.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-zinc-800">
              <div>
                <h3 className="text-5xl font-bold text-[#dca570] mb-2">8+</h3>
                <p className="text-gray-400 font-medium">Years of Experience</p>
              </div>
              <div>
                <h3 className="text-5xl font-bold text-[#dca570] mb-2">500+</h3>
                <p className="text-gray-400 font-medium">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

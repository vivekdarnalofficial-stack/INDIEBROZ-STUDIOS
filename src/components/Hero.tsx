import { motion } from "motion/react";
import { ArrowRight, Instagram, MessageCircle } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Studio Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-[#0a0a0a]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight mb-6">
            <span className="text-[#dca570]">Indiebroz</span> Studios
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 font-light mb-10 max-w-3xl mx-auto">
            Offering Music Production, Mixing & Mastering Services
          </p>
          
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-full text-black bg-[#dca570] hover:bg-[#c99560] transition-colors gap-2"
          >
            Book a Session <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>

      {/* Social Links - Left Side (Desktop) */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute left-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6 z-20 items-center"
      >
        <a href="https://www.instagram.com/vivekdarnal?igsh=aTEzcXM1dWhqdTFm&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="Instagram">
          <Instagram size={24} />
        </a>
        <a href="https://wa.me/918822386765" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="WhatsApp">
          <MessageCircle size={24} />
        </a>
      </motion.div>

      {/* Social Links - Bottom (Mobile/Tablet) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex lg:hidden gap-8 z-20"
      >
        <a href="https://www.instagram.com/vivekdarnal?igsh=aTEzcXM1dWhqdTFm&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="Instagram">
          <Instagram size={24} />
        </a>
        <a href="https://wa.me/918822386765" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="WhatsApp">
          <MessageCircle size={24} />
        </a>
      </motion.div>
    </section>
  );
}

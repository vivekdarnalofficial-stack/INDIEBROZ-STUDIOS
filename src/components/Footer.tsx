import { Instagram, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-gray-400 py-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} Indiebroz Studios. All rights reserved.</p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://www.instagram.com/vivekdarnal?igsh=aTEzcXM1dWhqdTFm&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="https://wa.me/918822386765" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#dca570] transition-colors" aria-label="WhatsApp">
              <MessageCircle size={20} />
            </a>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#home" className="hover:text-[#dca570] transition-colors">Home</a>
            <a href="#services" className="hover:text-[#dca570] transition-colors">Services</a>
            <a href="#works" className="hover:text-[#dca570] transition-colors">Works</a>
            <a href="#contact" className="hover:text-[#dca570] transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

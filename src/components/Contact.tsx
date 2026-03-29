import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Instagram, MessageCircle, CheckCircle } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    service: "mix",
    details: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "a72db0f8-d66e-424d-b3ad-c2c5a1038847",
          name: formData.fullName,
          email: formData.email,
          subject: `New Booking Request: ${formData.service}`,
          message: `Name: ${formData.fullName}\nEmail: ${formData.email}\nService Requested: ${formData.service}\n\nProject Details:\n${formData.details}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        setFormData({ fullName: "", email: "", service: "mix", details: "" });
      } else {
        alert("Something went wrong. Please try again or contact directly.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again or contact directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] text-white border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Book a <span className="text-[#dca570]">Session</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Ready to take your music to the next level? Get in touch with us today.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <p className="text-gray-400 leading-relaxed">
                Reach out directly or fill out the form to discuss your project requirements, rates, and availability.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#111] rounded-full text-[#dca570]">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Email</h4>
                  <a href="mailto:vivekdarnalofficial@gmail.com" className="text-gray-400 hover:text-[#dca570] transition-colors">
                    vivekdarnalofficial@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#111] rounded-full text-[#dca570]">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Phone</h4>
                  <a href="tel:+918822386765" className="text-gray-400 hover:text-[#dca570] transition-colors">
                    +91-8822386765
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#111] rounded-full text-[#dca570]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Location</h4>
                  <p className="text-gray-400">Assam, India</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-zinc-800">
              <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/vivekdarnal?igsh=aTEzcXM1dWhqdTFm&utm_source=qr" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#111] rounded-full text-gray-400 hover:text-[#dca570] hover:bg-zinc-900 transition-all border border-zinc-800" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="https://wa.me/918822386765" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#111] rounded-full text-gray-400 hover:text-[#dca570] hover:bg-zinc-900 transition-all border border-zinc-800" aria-label="WhatsApp">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] p-8 rounded-2xl border border-zinc-800"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full min-h-[420px] text-center space-y-4"
              >
                <div className="w-16 h-16 bg-[#dca570]/10 text-[#dca570] rounded-full flex items-center justify-center mb-2">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-bold text-white">Request Sent!</h3>
                <p className="text-gray-400 max-w-sm">
                  Thank you for reaching out. We'll get back to you shortly to discuss your project.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-[#dca570] hover:text-[#c99560] transition-colors font-medium"
                >
                  Send another request
                </button>
              </motion.div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#dca570] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#dca570] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-400 mb-2">
                    Service Required
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#dca570] transition-colors appearance-none"
                  >
                    <option value="mix">Mix Engineering</option>
                    <option value="production">Music Production</option>
                    <option value="mastering">Mastering</option>
                    <option value="vocal">Vocal Tuning & Editing</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="details" className="block text-sm font-medium text-gray-400 mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="details"
                    required
                    value={formData.details}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your song, genre, and what you're looking for..."
                    className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#dca570] transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#dca570] hover:bg-[#c99560] disabled:opacity-70 disabled:cursor-not-allowed text-black font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Request"
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

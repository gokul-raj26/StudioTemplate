import { useState } from 'react';
import { MapPin, Phone, Clock, Instagram, Mail, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventDate: '',
    location: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', eventDate: '', location: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-dark relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-4">
            Let's Capture Your <span className="text-gold">Love Story</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ready to create timeless memories? Get in touch with us today
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-dark-lighter p-8 rounded-lg">
              <h3 className="text-2xl font-light text-white mb-6">Studio Information</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-medium mb-1">Location</p>
                    <p className="text-gray-400 leading-relaxed">
                      First Floor, Plot No: 09, Medavakkam Main Rd,<br />
                      Chinna Kovilambakkam, Nanmangalam,<br />
                      Chennai – 600129, Tamil Nadu
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-medium mb-1">Phone</p>
                    <a href="tel:08610849928" className="text-gray-400 hover:text-gold transition-colors">
                      086108 49928
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-medium mb-1">Studio Hours</p>
                    <p className="text-gray-400">Opens 10 AM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Instagram className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-medium mb-1">Follow Us</p>
                    <a
                      href="https://www.instagram.com/createrz_candidstudio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gold transition-colors"
                    >
                      @createrz_candidstudio
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-white font-medium mb-1">Email</p>
                    <a
                      href="mailto:info@createrzcandid.com"
                      className="text-gray-400 hover:text-gold transition-colors"
                    >
                      info@createrzcandid.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-dark-lighter rounded-lg overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0123456789!2d80.2!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Createrz Candid Studio Location"
              />
            </div>
          </div>

          <div className="bg-dark-lighter p-8 rounded-lg">
            <h3 className="text-2xl font-light text-white mb-6">Send Us a Message</h3>

            {isSubmitted ? (
              <div className="bg-gold/10 border border-gold text-gold p-6 rounded-lg text-center">
                <p className="text-lg">Thank you for your inquiry!</p>
                <p className="text-sm mt-2">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name *"
                    required
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number *"
                    required
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    placeholder="Event Date"
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Event Location"
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message *"
                    required
                    rows={4}
                    className="w-full bg-black/50 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-gold focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold text-black px-8 py-4 rounded-full font-medium hover:bg-yellow-600 transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

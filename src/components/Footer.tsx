import { Camera, Instagram, Phone, Mail, MapPin, Heart } from 'lucide-react';

const instagramImages = [
  'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/265705/pexels-photo-265705.jpeg?auto=compress&cs=tinysrgb&w=300',
];

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h3 className="text-2xl font-light text-white mb-6 text-center">Follow Our Journey</h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {instagramImages.map((image, index) => (
              <a
                key={index}
                href="https://www.instagram.com/createrz_candidstudio"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group overflow-hidden rounded-lg aspect-square"
              >
                <img
                  src={image}
                  alt={`Instagram post ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Camera className="w-8 h-8 text-gold" />
              <div>
                <h3 className="text-xl font-semibold text-white">Createrz Candid Studio</h3>
                <p className="text-sm text-gold">கிரியேட்டர்ஸ்</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              Turning wedding moments into timeless stories through cinematic photography and films.
            </p>
            <div className="flex items-center space-x-2 text-gray-400">
              <Heart className="w-4 h-4 text-gold fill-gold" />
              <span className="text-sm">Crafted with Love for Weddings</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Candid Wedding Photography</li>
              <li>Wedding Cinematography</li>
              <li>Pre-Wedding Shoots</li>
              <li>Engagement Coverage</li>
              <li>Premium Albums</li>
              <li>Drone Shoots</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-medium text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                <span className="text-gray-400 text-sm">
                  Medavakkam Main Rd, Chennai – 600129
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <a href="tel:08610849928" className="text-gray-400 hover:text-gold transition-colors">
                  086108 49928
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-gold flex-shrink-0" />
                <a
                  href="mailto:info@createrzcandid.com"
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  info@createrzcandid.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Instagram className="w-5 h-5 text-gold flex-shrink-0" />
                <a
                  href="https://www.instagram.com/createrz_candidstudio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gold transition-colors"
                >
                  @createrz_candidstudio
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Createrz Candid Studio. All rights reserved.
            </p>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Wedding Photographer in Chennai</span>
              <span>•</span>
              <span>Candid Wedding Photography</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

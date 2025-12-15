import { useState, useEffect } from 'react';
import { Menu, X, Camera } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Camera className="w-8 h-8 text-gold" />
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-white">Createrz Candid Studio</h1>
              <p className="text-xs text-gold">கிரியேட்டர்ஸ்</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-gold transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-gold transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-gold transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-white hover:text-gold transition-colors">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-white hover:text-gold transition-colors">
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gold text-black px-6 py-2 rounded-full hover:bg-yellow-600 transition-all"
            >
              Contact Us
            </button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/98 backdrop-blur-md">
          <div className="px-4 pt-2 pb-6 space-y-4">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left py-3 text-white hover:text-gold transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-3 text-white hover:text-gold transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-3 text-white hover:text-gold transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="block w-full text-left py-3 text-white hover:text-gold transition-colors"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="block w-full text-left py-3 text-white hover:text-gold transition-colors"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full bg-gold text-black px-6 py-3 rounded-full hover:bg-yellow-600 transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

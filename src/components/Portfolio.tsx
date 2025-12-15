import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const categories = ['All', 'Weddings', 'Pre-Wedding', 'Bride & Groom', 'Love Stories'];

const portfolioItems = [
  {
    id: 1,
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Priya & Karthik',
    location: 'Chennai',
  },
  {
    id: 2,
    category: 'Pre-Wedding',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Divya & Arun',
    location: 'Mahabalipuram',
  },
  {
    id: 3,
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Ananya & Vikram',
    location: 'Chennai',
  },
  {
    id: 4,
    category: 'Bride & Groom',
    image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Lakshmi & Rajesh',
    location: 'Coimbatore',
  },
  {
    id: 5,
    category: 'Love Stories',
    image: 'https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Meera & Suresh',
    location: 'Pondicherry',
  },
  {
    id: 6,
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/265705/pexels-photo-265705.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Nithya & Ganesh',
    location: 'Madurai',
  },
  {
    id: 7,
    category: 'Pre-Wedding',
    image: 'https://images.pexels.com/photos/1667849/pexels-photo-1667849.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Shruti & Arjun',
    location: 'Ooty',
  },
  {
    id: 8,
    category: 'Bride & Groom',
    image: 'https://images.pexels.com/photos/2253842/pexels-photo-2253842.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Kavya & Ashwin',
    location: 'Bangalore',
  },
  {
    id: 9,
    category: 'Weddings',
    image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800',
    couple: 'Pooja & Harish',
    location: 'Chennai',
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  const openLightbox = (id: number) => {
    setLightboxImage(id);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const nextImage = () => {
    if (lightboxImage !== null) {
      const currentIndex = filteredItems.findIndex((item) => item.id === lightboxImage);
      const nextIndex = (currentIndex + 1) % filteredItems.length;
      setLightboxImage(filteredItems[nextIndex].id);
    }
  };

  const prevImage = () => {
    if (lightboxImage !== null) {
      const currentIndex = filteredItems.findIndex((item) => item.id === lightboxImage);
      const prevIndex = (currentIndex - 1 + filteredItems.length) % filteredItems.length;
      setLightboxImage(filteredItems[prevIndex].id);
    }
  };

  const currentLightboxItem = filteredItems.find((item) => item.id === lightboxImage);

  return (
    <section id="portfolio" className="py-20 bg-dark relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-4">
            Our <span className="text-gold">Stories</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Every wedding is a unique story waiting to be told
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-gold text-black'
                  : 'bg-dark-lighter text-white hover:bg-dark-lighter/80 border border-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item.id)}
              className="group relative overflow-hidden rounded-lg cursor-pointer aspect-square"
            >
              <img
                src={item.image}
                alt={`${item.couple} wedding`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-light mb-1">{item.couple}</h3>
                <p className="text-sm text-gold">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage !== null && currentLightboxItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm p-3 rounded-full transition-all"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          <div className="max-w-5xl w-full">
            <img
              src={currentLightboxItem.image}
              alt={`${currentLightboxItem.couple} wedding`}
              className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-6">
              <h3 className="text-2xl font-light text-white mb-2">{currentLightboxItem.couple}</h3>
              <p className="text-gold">{currentLightboxItem.location}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

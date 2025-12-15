import { Camera, Video, Heart, Image, Book, Plane } from 'lucide-react';

const services = [
  {
    icon: Camera,
    title: 'Candid Wedding Photography',
    description: 'Capturing authentic moments and genuine emotions as they naturally unfold, creating a visual narrative of your special day.',
    image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Video,
    title: 'Wedding Cinematography',
    description: 'Cinematic films that bring your love story to life with stunning visuals, emotional storytelling, and Hollywood-grade production.',
    image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Heart,
    title: 'Pre-Wedding Shoots',
    description: 'Romantic outdoor sessions that capture your love story in breathtaking locations, creating memories before the big day.',
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Image,
    title: 'Engagement & Reception',
    description: 'Complete coverage of all your wedding celebrations, from intimate engagements to grand reception parties.',
    image: 'https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Book,
    title: 'Premium Albums & Books',
    description: 'Luxurious handcrafted albums with the finest materials, designed to preserve your memories for generations.',
    image: 'https://images.pexels.com/photos/265705/pexels-photo-265705.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: Plane,
    title: 'Drone & Creative Shoots',
    description: 'Spectacular aerial cinematography and innovative creative angles that add a unique dimension to your wedding story.',
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-black relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Comprehensive wedding photography and cinematography solutions tailored to tell your unique love story
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg bg-dark-lighter hover:transform hover:scale-105 transition-all duration-500 cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                <div className="absolute top-6 left-6">
                  <div className="bg-gold/90 p-3 rounded-full">
                    <service.icon className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-light text-white mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="absolute inset-0 border-2 border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

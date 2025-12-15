import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya & Karthik',
    review: 'Beyond expectations! Createrz captured every emotion beautifully. The team made us feel comfortable throughout. Highly recommended!',
    rating: 5,
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Divya & Arun',
    review: 'Professional and creative team. The video quality is excellent and they captured moments we didn\'t even notice. Worth every penny!',
    rating: 5,
    image: 'https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Ananya & Vikram',
    review: 'Exceptional service! Mr. Avinash and his team were so professional. The candid shots are absolutely stunning. Thank you for preserving our memories!',
    rating: 5,
    image: 'https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Lakshmi & Rajesh',
    review: 'The best decision we made for our wedding! The creativity and attention to detail is remarkable. Every photo tells a beautiful story.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Meera & Suresh',
    review: 'Outstanding work! The team captured the essence of our South Indian wedding perfectly. The album is a treasure we\'ll cherish forever.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Nithya & Ganesh',
    review: 'Excellent video quality and professional behavior. They understood our vision and delivered beyond what we imagined. Highly professional!',
    rating: 5,
    image: 'https://images.pexels.com/photos/265705/pexels-photo-265705.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white mb-4">
            What Our <span className="text-gold">Couples Say</span>
          </h2>
          <div className="h-1 w-24 bg-gold mx-auto mb-6" />

          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-gold text-gold" />
              ))}
            </div>
            <span className="text-2xl font-semibold text-white">5.0</span>
          </div>

          <p className="text-lg text-gray-400">
            Based on 298 Google Reviews
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-dark-lighter p-8 rounded-lg relative hover:transform hover:scale-105 transition-all duration-300"
            >
              <Quote className="w-12 h-12 text-gold/20 absolute top-6 right-6" />

              <div className="flex items-center space-x-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-lg font-medium text-white">{testimonial.name}</h3>
                  <div className="flex mt-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.review}"
              </p>

              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-sm text-gold">Google Review</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.google.com/search?q=createrz+candid+studio"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-dark-lighter hover:bg-dark text-white px-8 py-4 rounded-full transition-all border border-gold/30 hover:border-gold"
          >
            Read All 298 Reviews
          </a>
        </div>
      </div>
    </section>
  );
}

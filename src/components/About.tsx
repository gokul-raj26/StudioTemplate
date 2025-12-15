import { Heart, Award, Users, Camera } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              Where Love Meets
              <span className="text-gold block">Artistry</span>
            </h2>

            <div className="h-1 w-24 bg-gold" />

            <p className="text-lg text-gray-300 leading-relaxed">
              At Createrz Candid Studio, we don't just capture weddings—we craft timeless narratives
              that celebrate love in its purest form. Every smile, every tear, every stolen glance
              becomes part of an eternal story.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              Under the visionary leadership of <span className="text-gold font-semibold">Mr. Avinash</span>,
              our team brings together passion, creativity, and technical excellence to create
              wedding memories that transcend time.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              We believe in structured planning, genuine connections with our couples, and creating
              a comfortable atmosphere where authentic moments naturally unfold. Your wedding day
              is a once-in-a-lifetime celebration, and we're honored to preserve its magic forever.
            </p>

            <div className="flex items-center space-x-4 pt-4">
              <div className="flex items-center space-x-2">
                <Award className="w-6 h-6 text-gold" />
                <span className="text-white">Award-Winning</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-6 h-6 text-gold" />
                <span className="text-white">298+ Happy Couples</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/3014856/pexels-photo-3014856.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Wedding couple"
                className="w-full h-64 object-cover rounded-lg shadow-2xl"
              />
              <div className="bg-dark-lighter p-6 rounded-lg text-center">
                <Users className="w-8 h-8 text-gold mx-auto mb-3" />
                <p className="text-3xl font-semibold text-white mb-1">298+</p>
                <p className="text-gray-400">Weddings Captured</p>
              </div>
            </div>

            <div className="space-y-4 mt-8">
              <div className="bg-dark-lighter p-6 rounded-lg text-center">
                <Camera className="w-8 h-8 text-gold mx-auto mb-3" />
                <p className="text-3xl font-semibold text-white mb-1">5.0</p>
                <p className="text-gray-400">Google Rating</p>
              </div>
              <img
                src="https://images.pexels.com/photos/2788488/pexels-photo-2788488.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Wedding moment"
                className="w-full h-64 object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

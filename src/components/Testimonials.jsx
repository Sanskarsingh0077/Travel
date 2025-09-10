import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Mumbai, India',
      rating: 5,
      text: 'Bats Traveller made our European honeymoon absolutely magical! Every detail was perfectly planned, and the customer service was exceptional. We felt like VIPs throughout our journey.',
      trip: 'European Grand Tour',
      avatar: 'Professional headshot of a smiling Indian woman'
    },
    {
      id: 2,
      name: 'Rajesh Kumar',
      location: 'Delhi, India',
      rating: 5,
      text: 'The Rajasthan Royal tour exceeded all our expectations. The heritage hotels, guided tours, and cultural experiences were incredible. Highly recommend Bats Traveller for authentic travel experiences.',
      trip: 'Rajasthan Royal Package',
      avatar: 'Professional headshot of a smiling Indian man'
    },
    {
      id: 3,
      name: 'Anita Patel',
      location: 'Ahmedabad, India',
      rating: 5,
      text: 'Our family trip to Kerala was phenomenal! The houseboat experience, spice plantation visits, and hill station stays were perfectly organized. The kids loved every moment of it.',
      trip: 'Kerala Backwaters',
      avatar: 'Professional headshot of a smiling Indian woman with family'
    },
    {
      id: 4,
      name: 'Vikram Singh',
      location: 'Jaipur, India',
      rating: 5,
      text: 'The Himalayan adventure was a once-in-a-lifetime experience! Professional guides, comfortable accommodations, and breathtaking views. Bats Traveller knows how to create unforgettable memories.',
      trip: 'Himalayan Adventure',
      avatar: 'Professional headshot of a smiling Indian man with mountain background'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="section-padding bg-[#0D1B2A]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            What Our <span className="text-[#D4AF37]">Travelers Say</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Real experiences from real travelers who trusted us with their dream journeys
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-2xl"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden">
                    <img  
                      className="w-full h-full object-cover"
                      alt={`${testimonials[currentIndex].name} testimonial photo`}
                     src="https://images.unsplash.com/photo-1644424235476-295f24d503d9" />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <Quote className="w-8 h-8 text-[#D4AF37] mb-4 mx-auto md:mx-0" />
                  
                  <p className="text-lg text-[#2C2C2C] mb-6 leading-relaxed italic">
                    "{testimonials[currentIndex].text}"
                  </p>

                  <div className="flex items-center justify-center md:justify-start space-x-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                    ))}
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-[#1B4F72] mb-1">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-600 mb-2">{testimonials[currentIndex].location}</p>
                    <p className="text-sm text-[#D4AF37] font-semibold">
                      {testimonials[currentIndex].trip}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#D4AF37] text-white rounded-full flex items-center justify-center hover:bg-[#B8941F] transition-colors shadow-lg"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-[#D4AF37] text-white rounded-full flex items-center justify-center hover:bg-[#B8941F] transition-colors shadow-lg"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-[#D4AF37]' : 'bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
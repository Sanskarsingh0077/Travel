import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Headphones as HeadphonesIcon, Heart } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trusted Packages',
      description: 'Verified and secure travel packages with complete transparency and no hidden costs.'
    },
    {
      icon: Zap,
      title: 'Fast Booking',
      description: 'Quick and easy booking process with instant confirmation and flexible payment options.'
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you before, during, and after your journey.'
    },
    {
      icon: Heart,
      title: 'Affordable Luxury',
      description: 'Premium travel experiences at competitive prices without compromising on quality.'
    }
  ];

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
            Why Choose <span className="text-[#D4AF37]">Bats Traveller</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence and customer satisfaction
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#D4AF37] to-[#F4D03F] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <div className="text-4xl font-bold text-[#D4AF37] mb-2">15+</div>
            <div className="text-gray-300">Years Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-[#D4AF37] mb-2">5000+</div>
            <div className="text-gray-300">Happy Customers</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-[#D4AF37] mb-2">100+</div>
            <div className="text-gray-300">Destinations</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-[#D4AF37] mb-2">98%</div>
            <div className="text-gray-300">Satisfaction Rate</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
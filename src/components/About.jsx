import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Heart } from 'lucide-react';

const About = () => {
  const achievements = [
    {
      icon: Award,
      number: '15+',
      label: 'Years of Excellence'
    },
    {
      icon: Users,
      number: '5000+',
      label: 'Happy Travelers'
    },
    {
      icon: Globe,
      number: '100+',
      label: 'Destinations Covered'
    },
    {
      icon: Heart,
      number: '98%',
      label: 'Customer Satisfaction'
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#1B4F72]">
              About <span className="text-[#D4AF37]">Bats Traveller</span>
            </h2>
            
            <p className="text-lg text-[#2C2C2C] mb-6 leading-relaxed">
              For over 15 years, Bats Traveller has been crafting extraordinary travel experiences that go beyond ordinary tourism. We believe that travel is not just about visiting places—it's about creating memories that last a lifetime.
            </p>

            <p className="text-lg text-[#2C2C2C] mb-8 leading-relaxed">
              Our passionate team of travel experts curates each journey with meticulous attention to detail, ensuring that every moment of your trip is filled with wonder, comfort, and authentic cultural experiences. From the snow-capped peaks of the Himalayas to the pristine beaches of the Maldives, we make your travel dreams come true.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-[#D4AF37] to-[#F4D03F] rounded-full flex items-center justify-center">
                      <IconComponent size={24} className="text-white" />
                    </div>
                    <div className="text-2xl font-bold text-[#1B4F72] mb-1">{achievement.number}</div>
                    <div className="text-sm text-[#2C2C2C]">{achievement.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img  
                className="w-full h-96 object-cover"
                alt="Bats Traveller team providing excellent customer service"
               src="https://images.unsplash.com/photo-1570900808791-d530855f79e3" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/30 to-transparent"></div>
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-[#D4AF37] mb-2">Mission</div>
                <p className="text-sm text-[#2C2C2C] max-w-48">
                  To make extraordinary travel accessible to everyone while creating lasting memories and meaningful connections.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
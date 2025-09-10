import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleLinkClick = (linkName) => {
    toast({
      title: "🚧 Navigation Feature",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleSocialClick = (platform) => {
    toast({
      title: "🚧 Social Media Integration",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const quickLinks = [
    'About Us', 'International Tours', 'Domestic Tours', 'Gallery', 'Contact Us', 'Privacy Policy'
  ];

  const destinations = [
    'Europe Tours', 'Asia Tours', 'Africa Safari', 'Golden Triangle', 'Kerala Backwaters', 'Rajasthan Royal'
  ];

  const socialLinks = [
    { icon: Facebook, name: 'Facebook' },
    { icon: Instagram, name: 'Instagram' },
    { icon: Twitter, name: 'Twitter' },
    { icon: Youtube, name: 'YouTube' }
  ];

  return (
    <footer className="bg-[#0D1B2A] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#F4D03F] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <span className="text-2xl font-bold font-['Playfair_Display']">
                Bats Traveller
              </span>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Creating extraordinary travel experiences for over 15 years. Your journey to discover the world starts with us.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm text-gray-300">
                  123 Travel Street, Mumbai, Maharashtra 400001
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm text-gray-300">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-[#D4AF37] flex-shrink-0" />
                <span className="text-sm text-gray-300">info@batstraveller.com</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <span className="text-xl font-bold mb-6 block text-[#D4AF37]">Quick Links</span>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Popular Destinations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span className="text-xl font-bold mb-6 block text-[#D4AF37]">Popular Destinations</span>
            <ul className="space-y-3">
              {destinations.map((destination, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(destination)}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors text-sm"
                  >
                    {destination}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <span className="text-xl font-bold mb-6 block text-[#D4AF37]">Connect With Us</span>
            
            <p className="text-gray-300 text-sm mb-6">
              Follow us on social media for travel inspiration, exclusive deals, and updates.
            </p>

            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleSocialClick(social.name)}
                    className="w-10 h-10 bg-[#1B4F72] rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors"
                  >
                    <IconComponent size={18} />
                  </button>
                );
              })}
            </div>

            <div className="bg-[#1B4F72] p-4 rounded-lg">
              <span className="text-sm font-semibold block mb-2">24/7 Emergency Support</span>
              <span className="text-[#D4AF37] font-bold">+91 98765 43210</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-[#1B4F72] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Bats Traveller. All rights reserved. | Designed with ❤️ for travelers
          </p>
          <div className="flex space-x-6 text-sm">
            <button
              onClick={() => handleLinkClick('Terms of Service')}
              className="text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => handleLinkClick('Privacy Policy')}
              className="text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleLinkClick('Cookie Policy')}
              className="text-gray-400 hover:text-[#D4AF37] transition-colors"
            >
              Cookie Policy
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
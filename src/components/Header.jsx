import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import NavMenu from '@/components/NavMenu';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section) => {
    toast({
      title: "🚧 Navigation Feature",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleBookNow = () => {
    toast({
      title: "🚧 Booking Feature",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };
  
  const internationalLocations = [
    { title: 'Europe Grand Tour', description: 'Paris, Rome, Barcelona', image: 'Iconic European landmarks' },
    { title: 'Southeast Asia Explorer', description: 'Thailand, Vietnam, Cambodia', image: 'Ancient temples in Asia' },
    { title: 'African Safari', description: 'Kenya & Tanzania', image: 'Wildlife on African savanna' },
  ];

  const domesticLocations = [
    { title: 'Golden Triangle', description: 'Delhi, Agra, Jaipur', image: 'Taj Mahal at sunrise' },
    { title: 'Kerala Backwaters', description: 'Kochi, Alleppey', image: 'Houseboat in Kerala' },
    { title: 'Himalayan Adventure', description: 'Leh, Ladakh', image: 'Monastery in the Himalayas' },
  ];

  const navItems = [
    { name: 'Home' },
    { name: 'International', dropdown: internationalLocations, featured: { title: 'New! Dubai Winter Escape', description: 'Experience luxury in the desert city.', image: 'Dubai skyline at night' } },
    { name: 'Domestic', dropdown: domesticLocations, featured: { title: 'Andaman Beach Paradise', description: 'Pristine beaches and crystal clear waters.', image: 'Tropical beach in Andaman' } },
    { name: 'Gallery' },
    { name: 'About' },
    { name: 'Contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0D1B2A] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <img src="https://horizons-cdn.hostinger.com/a427edab-30f5-41b6-97c6-a9426b087d66/6295ededf219c8aa733dfdc788e33cfb.png" alt="Bats Traveller Logo" className="h-12" />
          </motion.div>

          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) =>
              item.dropdown ? (
                <NavMenu key={item.name} item={item} />
              ) : (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.name)}
                  className="text-white hover:text-[#D4AF37] transition-colors duration-300 font-medium"
                >
                  {item.name}
                </button>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-white text-sm">
              <div className="flex items-center space-x-1">
                <Phone size={16} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail size={16} />
                <span>info@batstraveller.com</span>
              </div>
            </div>
            <button
              onClick={handleBookNow}
              className="btn-gold text-sm"
            >
              Book Now
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0D1B2A] border-t border-[#1B4F72]"
          >
            <div className="py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.name} className="px-4">
                    <button
                      onClick={() => handleNavClick(item.name)}
                      className="w-full text-left py-2 text-white hover:text-[#D4AF37] transition-colors flex justify-between items-center"
                    >
                      <span>{item.name}</span>
                      {item.dropdown && <ChevronDown size={16} />}
                    </button>
                </div>
              ))}
              <div className="px-4 py-4 space-y-2 text-white text-sm border-t border-t-[#1B4F72] mt-4">
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>info@batstraveller.com</span>
                </div>
              </div>
              <div className="px-4">
                <button
                  onClick={handleBookNow}
                  className="btn-gold w-full text-sm mt-2"
                >
                  Book Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
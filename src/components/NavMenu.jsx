import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const NavMenu = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (title) => {
    toast({
      title: '🚧 Itinerary Details',
      description: `This feature for ${title} isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
    });
  };

  const menuVariants = {
    hidden: { opacity: 0, y: 20, display: 'none' },
    visible: { opacity: 1, y: 0, display: 'block', transition: { duration: 0.3 } },
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="flex items-center space-x-1 text-white hover:text-[#D4AF37] transition-colors duration-300 font-medium">
        <span>{item.name}</span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px] bg-white rounded-lg shadow-2xl overflow-hidden z-20"
          >
            <div className="grid grid-cols-2">
              <div className="p-6 col-span-1 border-r border-gray-100">
                <span className="font-bold text-[#1B4F72] text-lg mb-4 block">Popular Tours</span>
                <ul className="space-y-3">
                  {item.dropdown.map((location) => (
                    <li key={location.title}>
                      <button
                        onClick={() => handleLinkClick(location.title)}
                        className="group flex flex-col text-left hover:bg-gray-100 p-2 rounded-md transition-colors w-full"
                      >
                        <span className="font-semibold text-[#1B4F72]">{location.title}</span>
                        <span className="text-sm text-gray-500">{location.description}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 col-span-1 bg-gray-50">
                <span className="font-bold text-[#1B4F72] text-lg mb-4 block">Featured</span>
                <div className="relative group rounded-lg overflow-hidden cursor-pointer" onClick={() => handleLinkClick(item.featured.title)}>
                  <img  alt={item.featured.image} className="w-full h-32 object-cover" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute bottom-0 left-0 p-3 text-white">
                    <h4 className="font-bold">{item.featured.title}</h4>
                    <p className="text-sm">{item.featured.description}</p>
                  </div>
                </div>
                 <button
                    onClick={() => handleLinkClick('All Tours')}
                    className="group flex items-center space-x-2 mt-4 text-[#1B4F72] font-semibold"
                 >
                    <span>View All Tours</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                 </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavMenu;
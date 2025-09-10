import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MapPin, Calendar, Users, Zap } from 'lucide-react';
import { useTourPopup } from '@/contexts/TourPopupContext';
import { toast } from '@/components/ui/use-toast';

const TourPopup = () => {
  const { isPopupVisible, popupData, hidePopup } = useTourPopup();

  const handleBookNow = () => {
    hidePopup();
    toast({
      title: "🚧 Booking Feature",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const popupVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4, type: 'spring' } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
  };

  if (!popupData) return null;

  const { title, name, destination, duration, price, rating, reviews, groupSize, image, description, highlights, region } = popupData;

  return (
    <AnimatePresence>
      {isPopupVisible && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={hidePopup}
        >
          <motion.div
            variants={popupVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img  alt={image} className="w-full h-64 object-cover rounded-t-2xl" src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <button
                onClick={hidePopup}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
              >
                <X size={24} />
              </button>
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <h2 className="text-4xl font-bold font-['Playfair_Display'] text-shadow">{title || name}</h2>
                <p className="text-lg text-shadow">{destination || description}</p>
              </div>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold text-[#1B4F72] mb-4">Tour Details</h3>
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600">
                  {duration && <div className="flex items-center space-x-2"><Calendar size={18} className="text-[#D4AF37]" /><span>{duration}</span></div>}
                  {rating && <div className="flex items-center space-x-2"><Star size={18} className="text-[#D4AF37]" /><span>{rating} ({reviews} reviews)</span></div>}
                  {groupSize && <div className="flex items-center space-x-2"><Users size={18} className="text-[#D4AF37]" /><span>{groupSize}</span></div>}
                  {region && <div className="flex items-center space-x-2"><MapPin size={18} className="text-[#D4AF37]" /><span>{region}</span></div>}
                </div>
                {highlights && (
                    <>
                        <h4 className="text-lg font-semibold text-[#1B4F72] mb-3">Highlights</h4>
                        <ul className="space-y-2">
                            {highlights.map((item, index) => (
                                <li key={index} className="flex items-center space-x-3 text-gray-700">
                                    <div className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
              </div>
              
              <div className="md:col-span-1 bg-gray-50 p-6 rounded-lg">
                <h3 className="text-2xl font-bold text-[#1B4F72] mb-4">Booking</h3>
                <div className="mb-4">
                  <span className="text-gray-500">Starting from</span>
                  <p className="text-4xl font-bold text-[#1B4F72]">{price}</p>
                  <span className="text-sm text-gray-500">per person</span>
                </div>
                <button
                  onClick={handleBookNow}
                  className="w-full btn-gold flex items-center justify-center space-x-2 text-lg py-4"
                >
                  <Zap size={20} />
                  <span>Book Now</span>
                </button>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Questions? Call us at +91 98765 43210
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TourPopup;
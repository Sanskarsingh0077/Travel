import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, Star } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useTourPopup } from '@/contexts/TourPopupContext';
import InfiniteScroller from '@/components/InfiniteScroller';


const InternationalTourCard = ({ tour, onMouseEnter, onMouseLeave }) => {
  const handleViewDetails = () => {
    toast({
      title: "🚧 Tour Details",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <motion.div
        whileHover={{ y: -8, scale: 1.05 }}
        className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer h-full flex flex-col"
      >
        <div className="relative h-64">
          <img  className="w-full h-full object-cover" alt={`${tour.title} international tour package`} src="https://images.unsplash.com/photo-1632178151697-fd971baa906f" />
          <div className="absolute top-4 right-4 bg-[#D4AF37] text-white px-3 py-1 rounded-full text-sm font-semibold">
            {tour.price}
          </div>
        </div>
        <div className="p-6 flex-grow flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="text-sm font-semibold">{tour.rating}</span>
              <span className="text-sm text-gray-500">({tour.reviews} reviews)</span>
            </div>
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Users size={16} />
              <span>{tour.groupSize}</span>
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2 text-[#1B4F72]">{tour.title}</h3>
          <div className="flex items-center space-x-1 mb-4 text-gray-600">
            <MapPin size={16} />
            <span className="text-sm">{tour.destination}</span>
          </div>
          <div className="mt-auto">
            <button onClick={(e) => { e.stopPropagation(); handleViewDetails(); }} className="w-full bg-[#1B4F72] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#0D1B2A] transition-colors">
              View Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


const PopularTours = () => {
  const tours = [
    {
      id: 1,
      title: 'European Grand Tour',
      destination: 'Paris, Rome, Barcelona',
      duration: '12 Days',
      price: '₹1,89,999',
      rating: 4.9,
      reviews: 156,
      groupSize: '8-12 People',
      image: 'Iconic European landmarks including Eiffel Tower and Colosseum',
      highlights: ['Eiffel Tower', 'Colosseum', 'Sagrada Familia']
    },
    {
      id: 2,
      title: 'Southeast Asia Explorer',
      destination: 'Thailand, Vietnam, Cambodia',
      duration: '10 Days',
      price: '₹85,999',
      rating: 4.8,
      reviews: 203,
      groupSize: '6-10 People',
      image: 'Ancient temples and bustling markets in Southeast Asia',
      highlights: ['Angkor Wat', 'Halong Bay', 'Bangkok Markets']
    },
    {
      id: 3,
      title: 'African Safari Adventure',
      destination: 'Kenya, Tanzania',
      duration: '8 Days',
      price: '₹1,45,999',
      rating: 4.9,
      reviews: 89,
      groupSize: '4-8 People',
      image: 'Wildlife safari with elephants and lions in African savanna',
      highlights: ['Serengeti', 'Masai Mara', 'Ngorongoro Crater']
    },
     {
      id: 4,
      title: 'Enchanting Japan',
      destination: 'Tokyo, Kyoto, Osaka',
      duration: '9 Days',
      price: '₹1,99,999',
      rating: 4.9,
      reviews: 112,
      groupSize: '6-10 People',
      image: 'Traditional Japanese temples and modern cityscapes',
      highlights: ['Shibuya Crossing', 'Fushimi Inari Shrine', 'Dotonbori']
    },
  ];

  return (
    <section className="section-padding bg-[#F8F9FA] overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1B4F72]">
            Popular International Tours
          </h2>
          <p className="text-lg text-[#2C2C2C] max-w-2xl mx-auto">
            Embark on extraordinary journeys to the world's most captivating destinations
          </p>
        </motion.div>
      </div>

      <InfiniteScroller items={tours} CardComponent={InternationalTourCard} />
        
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => toast({
              title: "🚧 View All International Tours",
              description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            })}
            className="btn-gold text-lg px-8 py-4"
          >
            View All International Tours
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularTours;
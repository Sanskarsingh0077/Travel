import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Star, Filter } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useTourPopup } from '@/contexts/TourPopupContext';
import InfiniteScroller from '@/components/InfiniteScroller';

const DomesticTourCard = ({ tour, onMouseEnter, onMouseLeave }) => {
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
        className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer border border-gray-100 h-full flex flex-col"
      >
        <div className="relative h-48">
          <img  className="w-full h-full object-cover" alt={`${tour.title} domestic tour package in India`} src="https://images.unsplash.com/photo-1632178151697-fd971baa906f" />
          <div className="absolute top-4 left-4 bg-[#D4AF37] text-white px-2 py-1 rounded-full text-xs font-semibold">
            {tour.region}
          </div>
          <div className="absolute top-4 right-4 bg-white text-[#1B4F72] px-3 py-1 rounded-full text-sm font-bold">
            {tour.price}
          </div>
        </div>
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="text-sm font-semibold">{tour.rating}</span>
              <span className="text-xs text-gray-500">({tour.reviews})</span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-gray-500">
              <Calendar size={14} />
              <span>{tour.duration}</span>
            </div>
          </div>
          <h3 className="text-lg font-bold mb-2 text-[#1B4F72]">{tour.title}</h3>
          <div className="flex items-center space-x-1 mb-3 text-gray-600">
            <MapPin size={14} />
            <span className="text-sm">{tour.destination}</span>
          </div>
          <div className="mt-auto">
            <button onClick={(e) => { e.stopPropagation(); handleViewDetails(); }} className="w-full bg-[#1B4F72] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#0D1B2A] transition-colors text-sm">
              View Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


const DomesticTours = () => {
  const tours = [
    {
      id: 1,
      title: 'Golden Triangle',
      destination: 'Delhi, Agra, Jaipur',
      duration: '6 Days',
      price: '₹25,999',
      rating: 4.8,
      reviews: 234,
      region: 'North India',
      image: 'Majestic Taj Mahal at sunrise with beautiful gardens',
      highlights: ['Taj Mahal', 'Red Fort', 'Hawa Mahal']
    },
    {
      id: 2,
      title: 'Kerala Backwaters',
      destination: 'Kochi, Alleppey, Munnar',
      duration: '7 Days',
      price: '₹32,999',
      rating: 4.9,
      reviews: 187,
      region: 'South India',
      image: 'Serene backwaters with traditional houseboat in Kerala',
      highlights: ['Houseboat Stay', 'Tea Plantations', 'Spice Gardens']
    },
    {
      id: 3,
      title: 'Rajasthan Royal',
      destination: 'Udaipur, Jodhpur, Jaisalmer',
      duration: '8 Days',
      price: '₹38,999',
      rating: 4.7,
      reviews: 156,
      region: 'West India',
      image: 'Magnificent palace architecture and desert landscapes in Rajasthan',
      highlights: ['City Palace', 'Mehrangarh Fort', 'Desert Safari']
    },
    {
      id: 4,
      title: 'Himalayan Adventure',
      destination: 'Manali, Leh, Ladakh',
      duration: '10 Days',
      price: '₹45,999',
      rating: 4.9,
      reviews: 98,
      region: 'North India',
      image: 'Snow-capped Himalayan peaks and pristine mountain valleys',
      highlights: ['Rohtang Pass', 'Pangong Lake', 'Monasteries']
    },
    {
      id: 5,
      title: 'Enchanting Northeast',
      destination: 'Sikkim, Darjeeling',
      duration: '7 Days',
      price: '₹35,999',
      rating: 4.8,
      reviews: 112,
      region: 'East India',
      image: 'Tea plantations in Darjeeling with Himalayan backdrop',
      highlights: ['Tsomgo Lake', 'Tiger Hill Sunrise', 'Tea Gardens']
    },
  ];

  const regions = ['All Regions', 'North India', 'South India', 'East India', 'West India'];

  const handleFilterByRegion = (region) => {
    toast({
      title: "🚧 Filter Feature",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1B4F72]">
            Discover <span className="text-[#D4AF37]">Incredible India</span>
          </h2>
          <p className="text-lg text-[#2C2C2C] max-w-2xl mx-auto">
            Explore the diverse beauty, rich culture, and heritage of India with our specially crafted domestic tours
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <div className="flex items-center space-x-2 text-[#1B4F72]">
            <Filter size={20} />
            <span className="font-semibold">Filter by Region:</span>
          </div>
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => handleFilterByRegion(region)}
              className="px-4 py-2 rounded-full border-2 border-[#1B4F72] text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white transition-colors duration-300"
            >
              {region}
            </button>
          ))}
        </motion.div>
      </div>

      <InfiniteScroller items={tours} CardComponent={DomesticTourCard} />
        
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => toast({
              title: "🚧 View All Domestic Tours",
              description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            })}
            className="btn-gold text-lg px-8 py-4"
          >
            View All Domestic Tours
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default DomesticTours;
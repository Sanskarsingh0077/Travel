import React from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';
import { useTourPopup } from '@/contexts/TourPopupContext';
import InfiniteScroller from '@/components/InfiniteScroller';

const DestinationCard = ({ tour: destination, onMouseEnter, onMouseLeave }) => {
  const handleViewDetails = () => {
    toast({
      title: "🚧 Destination Details",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <motion.div
        whileHover={{ y: -8, scale: 1.05 }}
        className="destination-card bg-white rounded-xl overflow-hidden shadow-lg h-80"
      >
        <div className="relative h-full">
          <img  className="w-full h-full object-cover" alt={`${destination.name} travel destination`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="card-content">
            <h3 className="text-xl font-bold mb-2 text-white">{destination.name}</h3>
            <p className="text-sm text-gray-200 mb-4">{destination.description}</p>
            <div className="flex items-center justify-between text-sm text-white mb-4">
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{destination.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign size={16} />
                <span className="font-bold text-[#D4AF37]">{destination.price}</span>
              </div>
            </div>
            <div className="view-details">
              <button onClick={(e) => { e.stopPropagation(); handleViewDetails(); }} className="w-full bg-[#D4AF37] text-white py-2 px-4 rounded-lg font-semibold hover:bg-[#B8941F] transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


const TopDestinations = () => {
  const destinations = [
    {
      id: 1,
      name: 'Santorini, Greece',
      price: '₹89,999',
      duration: '7 Days',
      image: 'Beautiful white buildings with blue domes overlooking the Aegean Sea in Santorini',
      description: 'Romantic sunsets and pristine beaches'
    },
    {
      id: 2,
      name: 'Bali, Indonesia',
      price: '₹65,999',
      duration: '6 Days',
      image: 'Lush green rice terraces and traditional temples in Bali',
      description: 'Tropical paradise with rich culture'
    },
    {
      id: 3,
      name: 'Swiss Alps',
      price: '₹1,25,999',
      duration: '8 Days',
      image: 'Snow-capped mountain peaks and pristine alpine lakes in Switzerland',
      description: 'Breathtaking mountain adventures'
    },
    {
      id: 4,
      name: 'Maldives',
      price: '₹95,999',
      duration: '5 Days',
      image: 'Crystal clear turquoise waters and overwater bungalows in Maldives',
      description: 'Ultimate luxury beach getaway'
    },
    {
      id: 5,
      name: 'Kyoto, Japan',
      price: '₹1,15,999',
      duration: '6 Days',
      image: 'Historic temples and bamboo forests in Kyoto',
      description: 'Ancient culture meets serene nature'
    }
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
            Top Destinations
          </h2>
          <p className="text-lg text-[#2C2C2C] max-w-2xl mx-auto">
            Discover the world's most breathtaking destinations with our carefully curated travel packages
          </p>
        </motion.div>
      </div>
      
      <InfiniteScroller items={destinations} CardComponent={DestinationCard} />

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
              title: "🚧 View All Destinations",
              description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            })}
            className="btn-gold text-lg px-8 py-4"
          >
            View All Destinations
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default TopDestinations;
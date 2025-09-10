import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ExternalLink } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Gallery = () => {
  const galleryImages = [
    {
      id: 1,
      image: 'Stunning sunset over tropical beach with palm trees',
      caption: 'Paradise found in Maldives',
      location: 'Maldives'
    },
    {
      id: 2,
      image: 'Ancient temple complex with intricate architecture',
      caption: 'Exploring ancient wonders',
      location: 'Cambodia'
    },
    {
      id: 3,
      image: 'Snow-covered mountain peaks with clear blue sky',
      caption: 'Alpine adventures await',
      location: 'Swiss Alps'
    },
    {
      id: 4,
      image: 'Colorful hot air balloons floating over landscape',
      caption: 'Magical morning in Cappadocia',
      location: 'Turkey'
    },
    {
      id: 5,
      image: 'Traditional Japanese garden with cherry blossoms',
      caption: 'Serenity in Kyoto',
      location: 'Japan'
    },
    {
      id: 6,
      image: 'Northern lights dancing over snowy landscape',
      caption: 'Aurora magic in Iceland',
      location: 'Iceland'
    },
    {
      id: 7,
      image: 'Vibrant market scene with local vendors and colorful goods',
      caption: 'Local flavors and culture',
      location: 'Morocco'
    },
    {
      id: 8,
      image: 'Luxury safari lodge overlooking African savanna',
      caption: 'Safari luxury experience',
      location: 'Kenya'
    },
    {
      id: 9,
      image: 'Crystal clear lagoon with overwater bungalows',
      caption: 'Tropical paradise living',
      location: 'Bora Bora'
    }
  ];

  const handleImageClick = (image) => {
    toast({
      title: "🚧 Image Gallery",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const handleInstagramClick = () => {
    toast({
      title: "🚧 Instagram Integration",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section className="section-padding bg-[#F8F9FA]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#1B4F72]">
            Travel <span className="text-[#D4AF37]">Gallery</span>
          </h2>
          <p className="text-lg text-[#2C2C2C] max-w-2xl mx-auto mb-8">
            Get inspired by breathtaking moments captured by our travelers around the world
          </p>
          <button
            onClick={handleInstagramClick}
            className="inline-flex items-center space-x-2 text-[#1B4F72] hover:text-[#D4AF37] transition-colors"
          >
            <Instagram size={20} />
            <span className="font-semibold">Follow us on Instagram</span>
            <ExternalLink size={16} />
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-xl"
              onClick={() => handleImageClick(item)}
            >
              <div className="aspect-square">
                <img  
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt={`Travel gallery image from ${item.location}`}
                 src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-sm font-semibold mb-1">{item.location}</p>
                  <p className="text-lg">{item.caption}</p>
                </div>
              </div>

              <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ExternalLink size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => toast({
              title: "🚧 View More Photos",
              description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
            })}
            className="btn-gold text-lg px-8 py-4"
          >
            View More Photos
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
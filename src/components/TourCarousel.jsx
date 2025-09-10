import React, { useState, useEffect, useCallback, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTourPopup } from '@/contexts/TourPopupContext';

const TourCarousel = ({ tours, card: CardComponent }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const hoverTimeoutRef = useRef(null);
  const { showPopup } = useTourPopup();
  
  const autoplay = useCallback(() => {
    if (!emblaApi) return;
    if (emblaApi.canScrollNext()) {
      emblaApi.scrollNext();
    } else {
      emblaApi.scrollTo(0);
    }
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(autoplay, 5000);
    return () => clearInterval(interval);
  }, [emblaApi, autoplay]);
  
  const handleMouseEnter = (index, tour) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      showPopup(tour);
    }, 3000);
    setHoveredIndex(index);
  };
  
  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setHoveredIndex(null);
  };

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {tours.map((tour, index) => (
          <div
            className="embla__slide p-4"
            key={tour.id || index}
            onMouseEnter={() => handleMouseEnter(index, tour)}
            onMouseLeave={handleMouseLeave}
          >
            <CardComponent tour={tour} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TourCarousel;
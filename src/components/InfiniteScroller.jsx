import React from 'react';
import { useTourPopup } from '@/contexts/TourPopupContext';

const InfiniteScroller = ({ items, CardComponent }) => {
  const { handleMouseEnterWithPopup, handleMouseLeaveWithPopup } = useTourPopup();
  
  const duplicatedItems = [...items, ...items];

  return (
    <div className="w-full inline-flex flex-nowrap overflow-hidden scroller group">
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 animate-scroll group-hover:paused">
        {duplicatedItems.map((item, index) => (
          <li key={`${item.id}-${index}`} className="w-[350px]">
            <CardComponent
              tour={item}
              onMouseEnter={() => handleMouseEnterWithPopup(item)}
              onMouseLeave={handleMouseLeaveWithPopup}
            />
          </li>
        ))}
      </ul>
      <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 animate-scroll group-hover:paused" aria-hidden="true">
        {duplicatedItems.map((item, index) => (
          <li key={`${item.id}-${index}-clone`} className="w-[350px]">
             <CardComponent
              tour={item}
              onMouseEnter={() => handleMouseEnterWithPopup(item)}
              onMouseLeave={handleMouseLeaveWithPopup}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InfiniteScroller;
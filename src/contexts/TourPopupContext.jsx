import React, { createContext, useState, useContext, useCallback, useRef } from 'react';

const TourPopupContext = createContext();

export const useTourPopup = () => useContext(TourPopupContext);

export const TourPopupProvider = ({ children }) => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [popupData, setPopupData] = useState(null);
  const hoverTimeoutRef = useRef(null);

  const showPopup = useCallback((data) => {
    setPopupData(data);
    setIsPopupVisible(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const hidePopup = useCallback(() => {
    setIsPopupVisible(false);
    setPopupData(null);
    document.body.style.overflow = 'auto';
  }, []);
  
  const handleMouseEnterWithPopup = useCallback((tour) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      showPopup(tour);
    }, 500);
  }, [showPopup]);
  
  const handleMouseLeaveWithPopup = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  }, []);

  const value = {
    isPopupVisible,
    popupData,
    showPopup,
    hidePopup,
    handleMouseEnterWithPopup,
    handleMouseLeaveWithPopup,
  };

  return (
    <TourPopupContext.Provider value={value}>
      {children}
    </TourPopupContext.Provider>
  );
};
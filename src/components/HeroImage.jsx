import React from 'react';
import { formatMonthYear } from '../utils/calendar';

const HeroImage = ({ currentDate, imageUrl }) => {
  const { year, month } = formatMonthYear(currentDate);

  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden bg-gray-200">
      {/* Background Image */}
      <img
        src={imageUrl}
        alt="Calendar hero"
        className="w-full h-full object-cover"
      />
      
      {/* Blue Geometric Overlay */}
      <div className="absolute bottom-0 right-0 w-64 h-40 overflow-hidden">
        <svg
          viewBox="0 0 256 160"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 160 L 256 160 L 256 60 Q 200 60 180 100 Q 160 140 100 140 Q 40 140 0 160 Z"
            fill="#1e88e5"
          />
        </svg>
        {/* Month and Year Text */}
        <div className="absolute bottom-4 right-6 text-white text-right">
          <div className="text-2xl md:text-3xl font-bold leading-none">{year}</div>
          <div className="text-xl md:text-2xl font-bold leading-tight">{month}</div>
        </div>
      </div>
    </div>
  );
};

export default HeroImage;

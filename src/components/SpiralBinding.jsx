import React from 'react';

const SpiralBinding = () => {
  return (
    <div className="flex justify-center items-center gap-1 py-2 bg-white">
      {[...Array(24)].map((_, i) => (
        <div
          key={i}
          className="spiral-ring"
          style={{ transform: `rotate(${i % 2 === 0 ? -10 : 10}deg)` }}
        />
      ))}
    </div>
  );
};

export default SpiralBinding;

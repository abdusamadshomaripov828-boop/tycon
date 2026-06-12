
import React from 'react';

const TopBar = ({ money, itPoints, crystals, day, timeUntilPayday }) => {
  {hasClock && (
  <span className="text-yellow-400">
    Время: {Math.floor(timeUntilPayday / 60)}:{(timeUntilPayday % 60).toString().padStart(2, '0')}
  </span>
)}
  return (
     
    <div className="flex justify-between items-center p-4 bg-gray-800 text-white shadow-lg">
      <div className="flex gap-6">
        <span className="font-bold">💰 {money}</span>
        <span className="font-bold">💻 {itPoints}</span>
        <span className="font-bold">💎 {crystals}</span>
      </div>

      <div className="text-sm">
        День {day} | Зарплата через: {Math.floor(timeUntilPayday / 60)}:{(timeUntilPayday % 60).toString().padStart(2, '0')}
      </div>
    </div>
  );
};

export default TopBar;
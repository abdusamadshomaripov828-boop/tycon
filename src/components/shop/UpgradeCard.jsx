import React from 'react';

const UpgradeCard = ({ item, onBuy, canAfford, label }) => (
  <div className="p-4 bg-gray-800 rounded border border-gray-700">
    <h3 className="font-bold">{item.name}</h3>
    <button 
      onClick={onBuy}
      disabled={!canAfford}
      className={`mt-2 w-full p-2 rounded ${canAfford ? 'bg-blue-600' : 'bg-gray-600'}`}
    >
      {label || `Купить за ${item.cost}`}
    </button>
  </div>
);

export default UpgradeCard;
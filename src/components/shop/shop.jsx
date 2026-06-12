import React from 'react';
import { shopItems } from '../../data/shopItems';
import UpgradeCard from './UpgradeCard';

const Shop = ({ onBuy, itPoints, money, hasClock }) => {
  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 text-white">
      <h2 className="text-2xl font-bold mb-6">Магазин улучшений</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shopItems.map(item => {
          // Если это часы и они уже есть — блокируем покупку
          const isBought = item.name === "Настенные часы" && hasClock;
          const canAfford = item.type === 'utility' ? money >= item.cost : itPoints >= item.cost;

          return (
            <UpgradeCard 
              key={item.id} 
              item={item} 
              onBuy={() => onBuy(item)}
              canAfford={canAfford && !isBought}
              label={isBought ? "Куплено" : undefined}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Shop;
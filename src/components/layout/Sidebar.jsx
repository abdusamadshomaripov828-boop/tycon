import React from 'react';

const Sidebar = ({ currentTab, onTabChange }) => {
  const tabs = [
    { id: 'office', name: '🏢 Офис' },
    { id: 'team', name: '👥 Команда' }, // <-- Добавили новую вкладку
    { id: 'contracts', name: '📋 Контракты' },
    { id: 'shop', name: '🛒 Магазин' },
    { id: 'profile', name: '👤 Профиль' }
  ];

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 p-4 flex flex-col gap-2">
      <div className="mb-8 px-4">
        <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          IT TYCOON
        </h2>
      </div>
      
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`text-left px-4 py-3 rounded font-bold transition duration-200 ${
            currentTab === tab.id 
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
              : 'text-gray-400 hover:bg-gray-800 hover:text-white'
          }`}
        >
          {tab.name}
        </button>
      ))}
    </aside>
  );
};

export default Sidebar;
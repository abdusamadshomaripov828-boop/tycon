import React, { useState } from 'react';

const MainMenu = ({ onStartGame }) => {
  const [showCredits, setShowCredits] = useState(false);

  if (showCredits) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold mb-8 text-blue-500">Создатели</h1>
        <p className="text-lg mb-4">Разработчик: Ты (Гендиректор)</p>
        <p className="text-gray-400 mb-8">IT Tycoon v0.1</p>
        <button 
          onClick={() => setShowCredits(false)}
          className="px-6 py-2 bg-gray-800 hover:bg-gray-700 rounded transition"
        >
          Назад
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white">
      <h1 className="text-6xl font-black mb-12 tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
        IT TYCOON
      </h1>
      
      <div className="flex flex-col gap-4 w-64">
        <button 
          onClick={onStartGame}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 font-bold rounded text-lg transition shadow-lg shadow-blue-500/20"
        >
          Новая игра
        </button>
        
        <button className="px-6 py-3 bg-gray-700 text-gray-400 font-bold rounded text-lg cursor-not-allowed">
          Продолжить (Скоро)
        </button>
        
        <button 
          onClick={() => setShowCredits(true)}
          className="px-6 py-3 bg-gray-800 hover:bg-gray-700 font-bold rounded text-lg transition"
        >
          Создатели
        </button>
      </div>
    </div>
  );
};

export default MainMenu;
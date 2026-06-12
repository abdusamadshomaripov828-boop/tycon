import React from 'react';

const HireMenu = ({ onHire, money }) => {
  // Список потенциальных кандидатов для найма
  const candidates = [
    { id: 'jnr', name: 'Джуниор', cost: 200, skill: 2 },
    { id: 'mid', name: 'Мидл', cost: 500, skill: 5 },
  ];

  return (
    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mt-4">
      <h3 className="text-xl font-bold text-white mb-4">Рынок труда</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {candidates.map((cand) => (
          <div key={cand.id} className="p-4 bg-gray-900 rounded border border-gray-700 flex justify-between items-center">
            <div>
              <p className="font-bold text-white">{cand.name}</p>
              <p className="text-sm text-gray-400">Скилл: {cand.skill} | Цена: {cand.cost}💰</p>
            </div>
            <button 
              onClick={() => onHire(cand)}
              disabled={money < cand.cost}
              className={`px-4 py-2 rounded font-bold ${
                money >= cand.cost 
                  ? 'bg-green-600 hover:bg-green-500 text-white' 
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              Нанять
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HireMenu;
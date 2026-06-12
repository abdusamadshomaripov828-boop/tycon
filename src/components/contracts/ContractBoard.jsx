import React from 'react';

const ContractBoard = ({ contracts, onAssign, onManualWork, activeEmployeesCount }) => {
  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 text-white">
      <h2 className="text-2xl font-bold mb-6">Биржа контрактов</h2>
      <div className="space-y-4">
        {contracts.map((contract) => (
          <div key={contract.id} className="p-4 bg-gray-800 rounded border border-gray-700 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">{contract.name}</h3>
              <div className="flex gap-4 text-sm text-gray-400 mt-1">
                <span>Сложность: {contract.workRequired}</span>
                {/* Счетчик: Сколько сотрудников занято / Всего мест */}
                <span className="text-blue-400 font-bold">Занято: {activeEmployeesCount}/4</span>
                <span>{contract.rewardMoney}💰</span>
                {contract.rewardCrystals > 0 && <span className="text-purple-400">+{contract.rewardCrystals} 💎</span>}
              </div>
            </div>
            
            <div className="flex gap-2">
              <button 
                onClick={() => onAssign(contract)}
                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded font-bold text-sm"
              >
                Нанять
              </button>
              <button 
                onClick={() => onManualWork(contract)}
                className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded font-bold text-sm"
              >
                Работать сам
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContractBoard; к
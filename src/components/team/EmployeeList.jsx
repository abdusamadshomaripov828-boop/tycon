import React from 'react';

const EmployeeList = ({ employees, onHire }) => {
  const isOfficeFull = employees.length >= 4;

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 text-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Управление персоналом</h2>
        <button 
          onClick={onHire}
          disabled={isOfficeFull}
          className={`px-4 py-2 rounded font-bold transition ${
            isOfficeFull ? 'bg-gray-700 text-gray-500' : 'bg-green-600 hover:bg-green-500'
          }`}
        >
          {isOfficeFull ? 'Офис заполнен' : '+ Нанять (200💰)'}
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {employees.map(emp => (
          <div key={emp.id} className="p-4 bg-gray-800 rounded border border-gray-700">
            <h3 className="font-bold">{emp.name}</h3>
            <p className="text-sm text-gray-400">Скилл: {emp.skill}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeList;
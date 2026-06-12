import React from 'react';

const OfficeView = ({ employees }) => {
  const maxDesks = 4;
  const desks = Array.from({ length: maxDesks }, (_, i) => i);

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
      <h2 className="text-2xl font-bold mb-4 text-white">Офис</h2>
      <div className="grid grid-cols-2 gap-4">
        {desks.map(index => {
          const emp = employees[index];
          return (
            <div key={index} className="h-40 border-2 border-gray-700 rounded-lg flex items-center justify-center">
              {emp ? <p className="text-white font-bold">{emp.name}</p> : <p className="text-gray-600">Свободно</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OfficeView;
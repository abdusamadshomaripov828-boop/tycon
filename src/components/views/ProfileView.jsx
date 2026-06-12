import React from 'react';

const ProfileView = ({ gameState, employees }) => {
  const totalSkill = employees.reduce((sum, emp) => sum + emp.skill, 0);

  return (
    <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 text-white max-w-2xl">
      <h2 className="text-3xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
        ПРОФИЛЬ СТУДИИ
      </h2>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-gray-800 p-4 rounded border border-gray-700">
          <p className="text-sm text-gray-400">Игровое время</p>
          <p className="text-2xl font-bold text-blue-400">{gameState.day}-й день</p>
        </div>
        <div className="bg-gray-800 p-4 rounded border border-gray-700">
          <p className="text-sm text-gray-400">Штат сотрудников</p>
          <p className="text-2xl font-bold text-green-400">{employees.length} / 4</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
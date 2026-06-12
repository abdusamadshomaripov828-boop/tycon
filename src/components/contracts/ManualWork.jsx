import React, { useState } from 'react';

const ManualWork = ({ contract, onClose, onFinish }) => {
  const [progress, setProgress] = useState(0);

  const handleTap = () => {
    const newProgress = Math.min(progress + 10, 100);
    setProgress(newProgress);
    if (newProgress === 100) {
      onFinish(contract);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-xl border border-blue-500 w-96 text-center">
        <h2 className="text-xl font-bold mb-4">{contract.name}</h2>
        <div className="w-full bg-gray-700 h-6 rounded-full overflow-hidden mb-6">
          <div className="bg-blue-500 h-full transition-all" style={{ width: `${progress}%` }}></div>
        </div>
        <button 
          onClick={handleTap}
          className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-lg font-bold w-full"
        >
          РАБОТАТЬ (ТАП!)
        </button>
        <button onClick={onClose} className="mt-4 text-gray-400 hover:text-white">Закрыть</button>
      </div>
    </div>
  );
};

export default ManualWork;
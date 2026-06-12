import React, { useState } from 'react';

// === Импорты Экранов и Интерфейса ===
import MainMenu from './components/screens/MainMenu';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';

// === Импорты Вкладок ===
import OfficeView from './components/views/OfficeView';
import EmployeeList from './components/team/EmployeeList';
import ContractBoard from './components/contracts/ContractBoard';
import Shop from './components/shop/shop';
import ProfileView from './components/views/ProfileView';

// === Импорты Логики и Данных ===
import { useGameLoop } from './hooks/useGameLoop';
import { initialGameState, initialEmployees } from './data/initialData'; 

function App() {
  
  
  const [currentScreen, setCurrentScreen] = useState('menu');
  const [currentTab, setCurrentTab] = useState('office');

  const [gameState, setGameState] = useState(initialGameState);
  const [employees, setEmployees] = useState(initialEmployees);
  const [logs, setLogs] = useState([]);

  const addLog = (message) => {
    setLogs(prev => [message, ...prev].slice(0, 5));
  };

  useGameLoop(gameState, setGameState, employees, setEmployees, addLog);

  const assignContract = (contract) => {
    setEmployees(prev => {
      let assigned = false;
      return prev.map(emp => {
        if (!assigned && emp.status === 'idle') {
          assigned = true;
          return { ...emp, status: 'working', currentContract: contract, progress: 0 };
        }
        return emp;
      });
    });
    addLog(`📋 Взят контракт: ${contract.name}`);
    
  };
  

 const handleUpgrade = (item) => {

  if (item.name === "Настенные часы" && gameState.hasClock) {
    addLog("❌ Часы уже куплены!");
    return;
  }
  // 1. Добавь состояние
const [activeManualContract, setActiveManualContract] = useState(null);

// 2. Внутри render (в самом низу App.jsx)
{activeManualContract && (
  <ManualWork 
    contract={activeManualContract} 
    onClose={() => setActiveManualContract(null)}
    onFinish={(contract) => {
      // Логика начисления награды сразу за ручную работу
      setGameState(prev => ({
        ...prev,
        money: prev.money + contract.rewardMoney,
        crystals: prev.crystals + contract.rewardCrystals
      }));
      addLog(`🎉 Контракт ${contract.name} завершен вручную!`);
    }}
  />
)}

 
  const canAfford = item.type === 'utility' ? gameState.money >= item.cost : gameState.itPoints >= item.cost;
  
  if (!canAfford) {
    addLog("❌ Недостаточно средств!");
    return;
  }


  setGameState(prev => ({
    ...prev,
    money: item.type === 'utility' ? prev.money - item.cost : prev.money,
    itPoints: item.type !== 'utility' ? prev.itPoints - item.cost : prev.itPoints,
    hasClock: item.name === "Настенные часы" ? true : prev.hasClock
  }));
  
  addLog(`✅ Куплено: ${item.name}`);
};

  const hireEmployee = () => {
    const HIRE_COST = 200;
    if (employees.length >= 4) {
      addLog("❌ Нет свободных столов!");
      return;
    }
    if (gameState.money < HIRE_COST) {
      addLog("❌ Недостаточно денег!");
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: `Разраб ${employees.length + 1}`,
      skill: 2,
      salary: 15,
      status: 'idle',
      progress: 0,
      mood: 1,
      currentContract: null
    };

    setGameState(prev => ({ ...prev, money: prev.money - HIRE_COST }));
    setEmployees(prev => [...prev, newEmployee]);
    addLog(`🎉 Нанят новый сотрудник!`);
  };

  if (currentScreen === 'menu') {
    return <MainMenu onStartGame={() => setCurrentScreen('game')} />;
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white font-sans overflow-hidden">
      <Sidebar currentTab={currentTab} onTabChange={setCurrentTab} />
      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        <TopBar {...gameState} />
        <main className="p-6 flex-1">
          {currentTab === 'office' && <OfficeView employees={employees} />}
          {currentTab === 'team' && <EmployeeList employees={employees} onHire={hireEmployee} />}
          {currentTab === 'contracts' && <ContractBoard onAssign={assignContract} />}
          {currentTab === 'shop' && <Shop onBuy={handleUpgrade} itPoints={gameState.itPoints} money={gameState.money} />}
          {currentTab === 'profile' && <ProfileView gameState={gameState} employees={employees} />}
          
          <div className="mt-8 bg-gray-900 p-4 rounded border border-gray-700">
            <h4 className="text-gray-400 text-sm mb-2 uppercase">Журнал</h4>
            {logs.map((msg, i) => <p key={i} className="text-sm font-mono text-blue-400">{msg}</p>)}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
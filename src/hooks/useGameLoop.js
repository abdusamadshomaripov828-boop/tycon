import { useEffect } from 'react';
import { contractsList } from '../data/contractsList';

export function useGameLoop(gameState, setGameState, employees, setEmployees, addLog) {
  useEffect(() => {
    const interval = setInterval(() => {
      
      // 1. Сначала обрабатываем работу сотрудников
      setEmployees(prevEmployees => {
        return prevEmployees.map(emp => {
          
          // АВТОФАРМ: Если сотрудник ничем не занят, он сам берет случайный контракт
          if (emp.status === 'idle') {
            const randomContract = contractsList[Math.floor(Math.random() * contractsList.length)];
            addLog(`🤖 ${emp.name} автоматически взял контракт: "${randomContract.name}"`);
            return {
              ...emp,
              status: 'working',
              currentContract: randomContract,
              progress: 0
            };
          }

          // Если сотрудник работает, двигаем его прогресс вперед
          if (emp.status === 'working' && emp.currentContract) {
            const nextProgress = emp.progress + emp.skill;
            
            // Проверяем, завершил ли он контракт
            if (nextProgress >= emp.currentContract.workRequired) {
              const rewardMoney = emp.currentContract.rewardMoney;
              const rewardIT = emp.currentContract.rewardIT;
              const contractName = emp.currentContract.name;

              // Начисляем награду игроку
              setGameState(prev => ({
                ...prev,
                money: prev.money + rewardMoney,
                itPoints: prev.itPoints + rewardIT
              }));

              addLog(`✅ ${emp.name} завершил "${contractName}"! Получено: +${rewardMoney}💰, +${rewardIT}💻`);

              // Освобождаем сотрудника
              return {
                ...emp,
                status: 'idle',
                currentContract: null,
                progress: 0
              };
            }

            // Если контракт еще не готов, просто прибавляем прогресс
            return {
              ...emp,
              progress: nextProgress
            };
          }

          return emp;
        });
      });

      // 2. Логика дней (каждую секунду таймер тикает, раз в 30 секунд — новый день)
      setGameState(prev => {
        if (prev.timeUntilPayday <= 1) {
          // Наступил новый день!
          return {
            ...prev,
            day: prev.day + 1,
            timeUntilPayday: 30
          };
        }
        return {
          ...prev,
          timeUntilPayday: prev.timeUntilPayday - 1
        };
      });

    }, 1000); // Игровой цикл срабатывает раз в секунду

    return () => clearInterval(interval);
  }, [setGameState, setEmployees, addLog]);
}
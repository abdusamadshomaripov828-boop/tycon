export const initialGameState = {
  money: 500,       // Начальные деньги
  itPoints: 0,      // Начальные IT-очки
  day: 1,           // ТЕКУЩИЙ ДЕНЬ
  timeUntilPayday: 30, // Таймер до следующего дня
  hasClock: false,
  crystals: 0
};

export const initialEmployees = [
  {
    id: 1,
    name: 'Джун Вася',
    skill: 1,
    salary: 10,
    status: 'idle',
    progress: 0,
    mood: 1, 
    currentContract: null
  }
];
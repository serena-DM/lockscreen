/**
 * 🎯 PHASE 2: LOGIQUE DE SECOUSSES
 * 
 * Formule: (jour_semaine)² mod 5
 */

export const getDayOfWeek = (): number => {
  const today = new Date();
  return today.getDay();
};

export const isFriday = (): boolean => {
  return getDayOfWeek() === 5;
};

export const calculateShakesNeeded = (): number => {
  if (isFriday()) {
    return 0;
  }

  const dayOfWeek = getDayOfWeek();
  const shakesNeeded = (dayOfWeek * dayOfWeek) % 5;

  return shakesNeeded === 0 ? 1 : shakesNeeded;
};

export const getDayName = (): string => {
  const days = [
    'Dimanche',
    'Lundi',
    'Mardi',
    'Mercredi',
    'Jeudi',
    'Vendredi',
    'Samedi',
  ];
  return days[getDayOfWeek()];
};

export const getShakeExplanation = (): string => {
  if (isFriday()) {
    return '🎉 Vendredi: Accès DIRECT!';
  }

  const day = getDayOfWeek();
  const dayName = getDayName();
  const calculation = day * day;
  const result = calculation % 5;
  const finalResult = result === 0 ? 1 : result;

  return `${dayName}: ${day}² = ${calculation}, ${calculation} mod 5 = ${finalResult} secousse(s)`;
};
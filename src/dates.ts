export function calculateDate(interval: number) {
  const today = new Date();
  today.setDate(today.getDate() + interval);
  return today;
}

export function getDueDays(dueDate: Date) {
  const today = new Date();
  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
export function getDueTimeInMs(dueDate: Date) {
  const today = new Date();
  const diffTime = dueDate.getTime() - today.getTime();
  return diffTime;
}

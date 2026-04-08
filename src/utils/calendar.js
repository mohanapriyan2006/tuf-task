import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths
} from 'date-fns';

export const getMonthData = (currentDate) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return {
    days,
    monthStart,
    monthEnd
  };
};

export const formatMonthYear = (date) => {
  return {
    year: format(date, 'yyyy'),
    month: format(date, 'MMMM').toUpperCase()
  };
};

export const getDayNumber = (date) => format(date, 'd');

export const isSameMonthDay = (date, currentMonth) => isSameMonth(date, currentMonth);

export const isTodayDay = (date) => isToday(date);

export const getNextMonth = (date) => addMonths(date, 1);

export const getPrevMonth = (date) => subMonths(date, 1);

export const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

import React from 'react';
import { isSameMonthDay, isTodayDay, getDayNumber } from '../utils/calendar';

const DayCell = ({
  date,
  currentMonth,
  isStart,
  isEnd,
  isInRange,
  isWeekend,
  onClick,
  onMouseEnter,
  onMouseLeave
}) => {
  const isCurrentMonth = isSameMonthDay(date, currentMonth);
  const isToday = isTodayDay(date);
  const dayNumber = getDayNumber(date);

  let className = 'calendar-day w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-sm cursor-pointer select-none';

  if (!isCurrentMonth) {
    className += ' other-month';
  } else if (isWeekend) {
    className += ' weekend-day';
  }

  if (isStart) {
    className += ' range-start';
  } else if (isEnd) {
    className += ' range-end';
  } else if (isInRange) {
    className += ' range-between';
  }

  if (isToday && !isStart && !isEnd) {
    className += ' today';
  }

  return (
    <div
      className={className}
      onClick={() => onClick(date)}
      onMouseEnter={() => onMouseEnter(date)}
      onMouseLeave={onMouseLeave}
    >
      {dayNumber}
    </div>
  );
};

export default DayCell;

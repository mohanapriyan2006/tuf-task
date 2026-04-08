import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DayCell from './DayCell';
import { getMonthData, weekDays, getNextMonth, getPrevMonth } from '../utils/calendar';

const Calendar = ({
  currentDate,
  setCurrentDate,
  startDate,
  endDate,
  hoverDate,
  setHoverDate,
  handleDateClick,
  isInRange,
  isStartDate,
  isEndDate
}) => {
  const { days, monthStart } = getMonthData(currentDate);

  const handlePrevMonth = () => {
    setCurrentDate(getPrevMonth(currentDate));
  };

  const handleNextMonth = () => {
    setCurrentDate(getNextMonth(currentDate));
  };

  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  return (
    <div className="bg-white p-4">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button
          onClick={handleNextMonth}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Week Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, index) => (
          <div
            key={day}
            className={`text-xs text-center font-medium py-1 ${
              index >= 5 ? 'weekend-header text-calendar-blue' : 'text-gray-600'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentDate.toISOString()}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-7 gap-1"
        >
          {days.map((date, index) => (
            <DayCell
              key={index}
              date={date}
              currentMonth={monthStart}
              isStart={isStartDate(date)}
              isEnd={isEndDate(date)}
              isInRange={isInRange(date)}
              isWeekend={isWeekend(date)}
              onClick={handleDateClick}
              onMouseEnter={setHoverDate}
              onMouseLeave={() => setHoverDate(null)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Selection Info */}
      {(startDate || endDate) && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg text-sm">
          <div className="text-calendar-blue font-medium">
            {startDate && !endDate && 'Select end date'}
            {startDate && endDate && `Selected: ${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;

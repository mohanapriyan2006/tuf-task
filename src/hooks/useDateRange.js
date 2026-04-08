import { useState, useCallback } from 'react';

export const useDateRange = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const handleDateClick = useCallback((date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setStartDate(date);
        setEndDate(null);
      } else {
        setEndDate(date);
      }
    }
  }, [startDate, endDate]);

  const isInRange = useCallback((date) => {
    if (!startDate) return false;
    if (!endDate && hoverDate && startDate) {
      return date > startDate && date <= hoverDate;
    }
    if (startDate && endDate) {
      return date > startDate && date < endDate;
    }
    return false;
  }, [startDate, endDate, hoverDate]);

  const isStartDate = useCallback((date) => {
    return startDate && date.getTime() === startDate.getTime();
  }, [startDate]);

  const isEndDate = useCallback((date) => {
    return endDate && date.getTime() === endDate.getTime();
  }, [endDate]);

  const clearRange = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setHoverDate(null);
  }, []);

  return {
    startDate,
    endDate,
    hoverDate,
    setHoverDate,
    handleDateClick,
    isInRange,
    isStartDate,
    isEndDate,
    clearRange
  };
};

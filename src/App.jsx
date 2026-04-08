import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import SpiralBinding from './components/SpiralBinding';
import HeroImage from './components/HeroImage';
import NotesSection from './components/NotesSection';
import Calendar from './components/Calendar';
import { useDateRange } from './hooks/useDateRange';
import { useLocalStorage } from './hooks/useLocalStorage';

// Hero images for each month (using Unsplash nature/adventure images)
const heroImages = [
  'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&q=80', // Jan - mountains
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80', // Feb - snow
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80', // Mar - nature
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80', // Apr - lake
  'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80', // May - forest
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80', // Jun - mountains
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80', // Jul - peaks
  'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800&q=80', // Aug - waterfall
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', // Sep - forest
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', // Oct - autumn
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80', // Nov - misty
  'https://images.unsplash.com/photo-1483664852095-d6cc6870705d?w=800&q=80', // Dec - winter
];

function App() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const {
    startDate,
    endDate,
    hoverDate,
    setHoverDate,
    handleDateClick,
    isInRange,
    isStartDate,
    isEndDate,
    clearRange
  } = useDateRange();

  // Persist notes in localStorage
  const [notesMap, setNotesMap] = useLocalStorage('calendar-notes', {});

  // Get current month key for notes
  const currentMonthKey = format(currentDate, 'yyyy-MM');
  const rangeKey = startDate && endDate 
    ? `${format(startDate, 'yyyy-MM-dd')}_${format(endDate, 'yyyy-MM-dd')}`
    : startDate 
      ? `${format(startDate, 'yyyy-MM-dd')}_range`
      : currentMonthKey;

  const currentNotes = notesMap[rangeKey] || '';

  const setCurrentNotes = (value) => {
    setNotesMap(prev => ({
      ...prev,
      [rangeKey]: value
    }));
  };

  // Get hero image based on current month
  const currentHeroImage = useMemo(() => {
    const month = currentDate.getMonth();
    return heroImages[month];
  }, [currentDate]);

  // Format selected range for display
  const selectedRangeDisplay = useMemo(() => {
    if (startDate && endDate) {
      return `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d')}`;
    }
    if (startDate) {
      return `${format(startDate, 'MMM d')} (select end date)`;
    }
    return null;
  }, [startDate, endDate]);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Main Calendar Container */}
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
        {/* Spiral Binding */}
        <SpiralBinding />

        {/* Hero Image with Blue Overlay */}
        <HeroImage 
          currentDate={currentDate} 
          imageUrl={currentHeroImage}
        />

        {/* Content Area: Notes + Calendar */}
        <div className="flex flex-col md:flex-row">
          {/* Notes Section - Left Side */}
          <div className="w-full md:w-48 border-r border-gray-200">
            <NotesSection
              notes={currentNotes}
              setNotes={setCurrentNotes}
              selectedRange={selectedRangeDisplay}
            />
          </div>

          {/* Calendar Section - Right Side */}
          <div className="flex-1">
            <Calendar
              currentDate={currentDate}
              setCurrentDate={setCurrentDate}
              startDate={startDate}
              endDate={endDate}
              hoverDate={hoverDate}
              setHoverDate={setHoverDate}
              handleDateClick={handleDateClick}
              isInRange={isInRange}
              isStartDate={isStartDate}
              isEndDate={isEndDate}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex justify-between items-center text-xs text-gray-500">
          <span>Click a date to start selection • Click again to end</span>
          {(startDate || endDate) && (
            <button
              onClick={clearRange}
              className="text-calendar-blue hover:text-calendar-blue-light transition-colors"
            >
              Clear selection
            </button>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="max-w-4xl mx-auto mt-6 text-center text-sm text-gray-600">
        <p className="mb-2">🎯 <strong>How to use:</strong> Click any date to set the start date, then click another date to set the end date.</p>
        <p>📝 Notes are automatically saved to your browser and linked to your selected date range.</p>
      </div>
    </div>
  );
}

export default App;

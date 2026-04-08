import React from 'react';

const NotesSection = ({ notes, setNotes, selectedRange }) => {
  const handleChange = (e) => {
    setNotes(e.target.value);
  };

  return (
    <div className="p-4 bg-white">
      <h3 className="text-sm font-semibold text-gray-700 mb-2">
        Notes {selectedRange && <span className="text-calendar-blue font-normal">({selectedRange})</span>}
      </h3>
      <div className="border border-gray-200 rounded">
        <textarea
          value={notes}
          onChange={handleChange}
          placeholder="Write your notes here..."
          className="w-full p-3 min-h-[144px] resize-none outline-none text-sm leading-6"
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 23px, #e0e0e0 23px, #e0e0e0 24px)',
            backgroundAttachment: 'local',
            lineHeight: '24px',
          }}
        />
      </div>
    </div>
  );
};

export default NotesSection;

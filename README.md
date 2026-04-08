# Interactive Calendar Component

A polished, interactive React calendar component inspired by physical wall calendars. Features date range selection, integrated notes, and responsive design.

## Features

- **Wall Calendar Aesthetic**: Hero image with blue geometric overlay matching the reference design
- **Date Range Selector**: Click to select start date, click again to select end date
- **Integrated Notes Section**: Write notes that persist to localStorage and are linked to selected date ranges
- **Fully Responsive**: Desktop side-by-side layout, mobile stacked layout
- **Smooth Animations**: Month transitions with Framer Motion
- **Weekend Highlighting**: Saturday and Sunday in blue (matching reference)
- **Month Navigation**: Navigate between months with arrow buttons
- **Today Indicator**: Current date highlighted with blue border

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- date-fns (date utilities)
- Framer Motion (animations)
- Lucide React (icons)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

1. **Select Date Range**: Click any date to set the start date, then click another date to set the end date
2. **Add Notes**: Type in the notes section - notes are automatically saved to localStorage
3. **Navigate Months**: Use arrow buttons to switch between months
4. **Clear Selection**: Click "Clear selection" to reset the date range

## Project Structure

```
src/
├── components/
│   ├── SpiralBinding.jsx    # Decorative spiral at top
│   ├── HeroImage.jsx         # Hero with blue overlay
│   ├── NotesSection.jsx      # Notes textarea
│   ├── Calendar.jsx          # Main calendar grid
│   └── DayCell.jsx           # Individual day component
├── hooks/
│   ├── useDateRange.js       # Date selection logic
│   └── useLocalStorage.js    # Persistence hook
├── utils/
│   └── calendar.js           # Date calculations
├── App.jsx                   # Main app component
├── index.css                 # Styles
└── main.jsx                  # Entry point
```

## Design Decisions

- **Blue color (#1e88e5)**: Matches the reference image's blue overlay
- **Weekend highlighting**: Saturday and Sunday displayed in blue per reference
- **Notes with lines**: Lined textarea mimicking physical calendar notes section
- **Spiral binding**: Decorative element at top suggesting wall calendar aesthetic
- **Dynamic hero images**: Changes monthly using Unsplash nature/adventure photos

## Screenshots

- Desktop: Side-by-side layout with hero image, notes on left, calendar on right
- Mobile: Stacked vertically for touch-friendly interaction

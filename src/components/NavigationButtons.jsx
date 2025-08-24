import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const NavigationButtons = ({ currentSection, setCurrentSection, totalSections }) => {
  return (
    <div className="flex justify-between">
      <button
        onClick={() => setCurrentSection(Math.min(totalSections - 1, currentSection + 1))}
        disabled={currentSection === totalSections - 1}
        className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
          currentSection === totalSections - 1
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
        }`}
      >
        Next
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default NavigationButtons;
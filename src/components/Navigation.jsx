import React from 'react';

const Navigation = ({ sections, currentSection, setCurrentSection }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg mb-8 p-4">
      <div className="flex overflow-x-auto gap-2">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <button
              key={index}
              onClick={() => setCurrentSection(index)}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg whitespace-nowrap transition-all ${
                currentSection === index
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Icon size={18} />
              {section.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;
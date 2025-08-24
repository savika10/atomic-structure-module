import React from 'react';

const ElementSelector = ({ elements, selectedElement, setSelectedElement }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Choose an Element</h3>
      <div className="grid grid-cols-2 gap-3">
        {Object.entries(elements).map(([key, element]) => (
          <button
            key={key}
            onClick={() => setSelectedElement(key)}
            className={`p-3 rounded-lg border-2 transition-all ${
              selectedElement === key
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="font-semibold">{element.symbol}</div>
            <div className="text-sm text-gray-600">{element.name}</div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ElementSelector;
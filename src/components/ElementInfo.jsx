import React from 'react';

const ElementInfo = ({ element }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Element Information</h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-2 bg-red-50 rounded">
          <span>Protons:</span>
          <span className="font-semibold text-red-600">{element.protons}</span>
        </div>
        <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
          <span>Neutrons:</span>
          <span className="font-semibold text-gray-600">{element.neutrons}</span>
        </div>
        <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
          <span>Electrons:</span>
          <span className="font-semibold text-blue-600">{element.electrons}</span>
        </div>
        <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
          <span>Atomic Number:</span>
          <span className="font-semibold text-purple-600">{element.protons}</span>
        </div>
      </div>
    </div>
  );
};

export default ElementInfo;
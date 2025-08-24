import React, { useState } from 'react';
import AtomVisualization from './AtomVisualization';
import ElementSelector from './ElementSelector';
import ElementInfo from './ElementInfo';
import AnimationControls from './AnimationControls';
import { elements } from '../data/constants';

const InteractiveBuilder = () => {
  const [selectedElement, setSelectedElement] = useState('hydrogen');
  const [isAnimating, setIsAnimating] = useState(true);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Interactive Atom Builder</h2>
      
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <ElementSelector 
            elements={elements}
            selectedElement={selectedElement}
            setSelectedElement={setSelectedElement}
          />
          
          <ElementInfo 
            element={elements[selectedElement]}
          />
          
          <AnimationControls 
            isAnimating={isAnimating}
            setIsAnimating={setIsAnimating}
          />
        </div>

        <AtomVisualization 
          selectedElement={selectedElement}
          isAnimating={isAnimating}
          elements={elements}
        />
      </div>
    </div>
  );
};

export default InteractiveBuilder;
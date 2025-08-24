import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const AnimationControls = ({ isAnimating, setIsAnimating }) => {
  const handleReset = () => {
    setIsAnimating(false);
    setTimeout(() => setIsAnimating(true), 100);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg">
      <div className="flex gap-2">
        <button
          onClick={() => setIsAnimating(!isAnimating)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
            isAnimating ? 'bg-orange-500 hover:bg-orange-600' : 'bg-green-500 hover:bg-green-600'
          } text-white transition-colors`}
        >
          {isAnimating ? <Pause size={16} /> : <Play size={16} />}
          {isAnimating ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
        >
          <RotateCcw size={16} />
          Reset
        </button>
      </div>
    </div>
  );
};

export default AnimationControls;
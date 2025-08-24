import React from 'react';

const Introduction = () => {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-xl">
        <h2 className="text-3xl font-bold mb-4">Welcome to Atomic Structure!</h2>
        <p className="text-lg">
          Discover the fascinating world of atoms - the building blocks of everything around us!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-500">
          <h3 className="text-xl font-semibold mb-3 text-gray-800">What is an Atom?</h3>
          <p className="text-gray-600">
            An atom is the smallest unit of matter that retains the properties of an element. 
            Despite being incredibly tiny, atoms contain even smaller particles that determine 
            their behavior and characteristics.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-500">
          <h3 className="text-xl font-semibold mb-3 text-gray-800">Why Study Atoms?</h3>
          <p className="text-gray-600">
            Understanding atomic structure helps us explain chemical reactions, 
            the properties of materials, and even how stars shine! It's the foundation 
            of chemistry and physics.
          </p>
        </div>
      </div>

      <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
        <h3 className="text-lg font-semibold mb-3 text-yellow-800">Fun Fact!</h3>
        <p className="text-yellow-700">
          If an atom were the size of a football stadium, the nucleus would be about the size of a marble at the center!
        </p>
      </div>
    </div>
  );
};

export default Introduction;

import React from 'react';

const AtomicComponents = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Components of an Atom</h2>
      
      <div className="grid gap-6">
        <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-red-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-red-700">Protons</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-700 mb-2"><strong>Location:</strong> Inside the nucleus</p>
              <p className="text-gray-700 mb-2"><strong>Charge:</strong> Positive (+1)</p>
              <p className="text-gray-700"><strong>Role:</strong> Determines the element's identity</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                The number of protons = Atomic number. For example, all carbon atoms have exactly 6 protons!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-500">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-gray-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-gray-700">Neutrons</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-700 mb-2"><strong>Location:</strong> Inside the nucleus</p>
              <p className="text-gray-700 mb-2"><strong>Charge:</strong> Neutral (0)</p>
              <p className="text-gray-700"><strong>Role:</strong> Adds mass and stability</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Neutrons can vary in number, creating different isotopes of the same element!
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
          <div className="flex items-center mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full mr-3"></div>
            <h3 className="text-xl font-semibold text-blue-700">Electrons</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-700 mb-2"><strong>Location:</strong> Around the nucleus in shells</p>
              <p className="text-gray-700 mb-2"><strong>Charge:</strong> Negative (-1)</p>
              <p className="text-gray-700"><strong>Role:</strong> Involved in chemical bonding</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Electrons orbit in specific energy levels or "shells" around the nucleus!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl">
        <h3 className="text-xl font-semibold mb-3">Key Relationships</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>• Protons = Electrons (in neutral atoms)</div>
          <div>• Atomic Number = Number of Protons</div>
          <div>• Mass Number = Protons + Neutrons</div>
          <div>• Electrons determine chemical behavior</div>
        </div>
      </div>
    </div>
  );
};

export default AtomicComponents;
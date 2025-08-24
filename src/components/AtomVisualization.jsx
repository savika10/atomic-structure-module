import React, { useRef, useEffect } from 'react';

const AtomVisualization = ({ selectedElement, isAnimating, elements }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 400;

    let animationId;
    let angle = 0;

    const animate = () => {
      if (!isAnimating) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const element = elements[selectedElement];

      // Draw nucleus
      ctx.fillStyle = '#ff6b6b';
      ctx.beginPath();
      ctx.arc(centerX, centerY, 20, 0, Math.PI * 2);
      ctx.fill();

      // Draw protons in nucleus
      ctx.fillStyle = '#ff4757';
      for (let i = 0; i < element.protons; i++) {
        const protonAngle = (i / element.protons) * Math.PI * 2;
        const protonX = centerX + Math.cos(protonAngle) * 8;
        const protonY = centerY + Math.sin(protonAngle) * 8;
        ctx.beginPath();
        ctx.arc(protonX, protonY, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw neutrons in nucleus
      ctx.fillStyle = '#747d8c';
      for (let i = 0; i < element.neutrons; i++) {
        const neutronAngle = (i / element.neutrons) * Math.PI * 2 + Math.PI / element.neutrons;
        const neutronX = centerX + Math.cos(neutronAngle) * 12;
        const neutronY = centerY + Math.sin(neutronAngle) * 12;
        ctx.beginPath();
        ctx.arc(neutronX, neutronY, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw electron shells and electrons
      const shells = element.electrons <= 2 ? 1 : element.electrons <= 10 ? 2 : 3;
      
      for (let shell = 0; shell < shells; shell++) {
        const radius = 60 + shell * 40;
        
        // Draw orbital path
        ctx.strokeStyle = '#ddd';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Calculate electrons in this shell
        let electronsInShell;
        if (shell === 0) electronsInShell = Math.min(2, element.electrons);
        else if (shell === 1) electronsInShell = Math.min(8, element.electrons - 2);
        else electronsInShell = element.electrons - 10;

        // Draw electrons
        ctx.fillStyle = '#3742fa';
        for (let e = 0; e < electronsInShell; e++) {
          const electronAngle = angle + (e / electronsInShell) * Math.PI * 2 + shell * 0.5;
          const electronX = centerX + Math.cos(electronAngle) * radius;
          const electronY = centerY + Math.sin(electronAngle) * radius;
          ctx.beginPath();
          ctx.arc(electronX, electronY, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      angle += 0.02;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [isAnimating, selectedElement, elements]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Atom Visualization</h3>
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          className="border border-gray-200 rounded-lg"
          style={{ maxWidth: '100%', height: 'auto' }}
        />
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Watch the electrons orbit around the nucleus containing protons and neutrons!
        </p>
      </div>
      
      <div className="mt-4 flex justify-center gap-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span>Protons</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
          <span>Neutrons</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span>Electrons</span>
        </div>
      </div>
    </div>
  );
};

export default AtomVisualization;
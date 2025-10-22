import { useState } from 'react';

export default function PixelScene() {
  const [playerX, setPlayerX] = useState(200);

  const movePlayer = (direction: 'left' | 'right') => {
    setPlayerX(prev => direction === 'left' ? Math.max(50, prev - 50) : Math.min(350, prev + 50));
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-b from-blue-400 to-blue-300 overflow-hidden pixel-art">
      {/* Background Mountains */}
      <div className="absolute bottom-20 left-0 w-full h-40">
        <div className="absolute bottom-0 left-10 w-32 h-32 bg-green-600 transform rotate-45 origin-bottom-left"></div>
        <div className="absolute bottom-0 left-32 w-40 h-40 bg-green-700 transform rotate-45 origin-bottom-left"></div>
        <div className="absolute bottom-0 right-20 w-36 h-36 bg-green-600 transform rotate-45 origin-bottom-right"></div>
      </div>
      
      {/* Ground */}
      <div className="absolute bottom-0 w-full h-20 bg-green-500"></div>
      <div className="absolute bottom-0 w-full h-4 bg-green-600"></div>
      
      {/* Grass Pattern */}
      {Array.from({length: 20}).map((_, i) => (
        <div key={i} className="absolute bottom-16 w-2 h-4 bg-green-400" style={{left: `${i * 20 + 10}px`}}></div>
      ))}
      
      {/* Player Character */}
      <div 
        className="absolute bottom-20 transition-all duration-300 ease-in-out"
        style={{left: `${playerX}px`}}
      >
        {/* Head */}
        <div className="w-8 h-8 bg-yellow-300 border-2 border-black mb-1 relative">
          <div className="absolute top-1 left-1 w-2 h-2 bg-black"></div>
          <div className="absolute top-1 right-1 w-2 h-2 bg-black"></div>
          <div className="absolute bottom-1 left-2 w-4 h-1 bg-black"></div>
        </div>
        
        {/* Body */}
        <div className="w-8 h-12 bg-blue-600 border-2 border-black mb-1"></div>
        
        {/* Arms */}
        <div className="absolute top-8 -left-2 w-4 h-2 bg-yellow-300 border border-black"></div>
        <div className="absolute top-8 -right-2 w-4 h-2 bg-yellow-300 border border-black"></div>
        
        {/* Legs */}
        <div className="flex gap-1">
          <div className="w-3 h-8 bg-blue-800 border border-black"></div>
          <div className="w-3 h-8 bg-blue-800 border border-black"></div>
        </div>
      </div>
      
      {/* Interactive Objects */}
      <div className="absolute bottom-20 right-20 w-12 h-12 bg-purple-600 border-2 border-black cursor-pointer hover:bg-purple-500">
        <div className="w-full h-full flex items-center justify-center text-white font-bold">📻</div>
      </div>
      
      {/* Controls */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button 
          onClick={() => movePlayer('left')}
          className="px-4 py-2 bg-gray-800 text-white border-2 border-gray-600 hover:bg-gray-700"
        >
          ←
        </button>
        <button 
          onClick={() => movePlayer('right')}
          className="px-4 py-2 bg-gray-800 text-white border-2 border-gray-600 hover:bg-gray-700"
        >
          →
        </button>
      </div>
      
      <style jsx>{`
        .pixel-art {
          image-rendering: pixelated;
          image-rendering: -moz-crisp-edges;
          image-rendering: crisp-edges;
        }
      `}</style>
    </div>
  );
}
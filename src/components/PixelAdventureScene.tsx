import React, { useState } from 'react';
import { PixelCharacter } from './PixelCharacter';

interface PixelAdventureSceneProps {
  characterSrc?: string;
  backgroundClass?: string;
  showUI?: boolean;
}

export const PixelAdventureScene: React.FC<PixelAdventureSceneProps> = ({
  characterSrc = "/placeholder.svg", // Ganti dengan sprite karakter Anda
  backgroundClass = "bg-gradient-to-b from-sky-300 to-green-400",
  showUI = true
}) => {
  const [characterPosition, setCharacterPosition] = useState({ x: 50, y: 70 });

  const moveCharacter = (direction: 'left' | 'right') => {
    setCharacterPosition(prev => ({
      ...prev,
      x: direction === 'left' 
        ? Math.max(10, prev.x - 10) 
        : Math.min(90, prev.x + 10)
    }));
  };

  return (
    <div className={`relative w-full h-96 overflow-hidden ${backgroundClass}`}>
      {/* Background Mountains */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-green-600 to-green-400">
        <div className="absolute bottom-16 left-10 w-0 h-0 border-l-8 border-r-8 border-b-16 border-transparent border-b-gray-600"></div>
        <div className="absolute bottom-20 left-20 w-0 h-0 border-l-12 border-r-12 border-b-20 border-transparent border-b-gray-700"></div>
        <div className="absolute bottom-12 right-20 w-0 h-0 border-l-10 border-r-10 border-b-18 border-transparent border-b-gray-600"></div>
      </div>

      {/* Ground */}
      <div className="absolute bottom-0 w-full h-16 bg-green-500 border-t-2 border-green-600">
        <div className="w-full h-full bg-repeat-x" style={{
          backgroundImage: `repeating-linear-gradient(90deg, 
            transparent 0px, transparent 8px, 
            rgba(0,0,0,0.1) 8px, rgba(0,0,0,0.1) 16px)`
        }}></div>
      </div>

      {/* Character */}
      <div 
        className="absolute transition-all duration-300 ease-in-out"
        style={{
          left: `${characterPosition.x}%`,
          bottom: `${characterPosition.y}px`
        }}
      >
        <PixelCharacter 
          src={characterSrc}
          size="large"
          animate={true}
          alt="Adventure Character"
        />
      </div>

      {/* UI Elements */}
      {showUI && (
        <>
          {/* Health/Energy Bar */}
          <div className="absolute top-4 left-4 bg-black bg-opacity-50 p-2 rounded">
            <div className="w-24 h-3 bg-red-600 rounded">
              <div className="w-20 h-full bg-red-400 rounded"></div>
            </div>
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button 
              onClick={() => moveCharacter('left')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold"
            >
              ←
            </button>
            <button 
              onClick={() => moveCharacter('right')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-bold"
            >
              →
            </button>
          </div>
        </>
      )}

      {/* Decorative Elements */}
      <div className="absolute bottom-20 left-32 w-4 h-4 bg-gray-500 rounded"></div>
      <div className="absolute bottom-24 right-40 w-6 h-6 bg-purple-500 rounded"></div>
    </div>
  );
};
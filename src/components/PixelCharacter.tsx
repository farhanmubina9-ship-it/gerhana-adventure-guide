import React from 'react';

interface PixelCharacterProps {
  src: string;
  alt?: string;
  size?: 'small' | 'medium' | 'large';
  animate?: boolean;
  className?: string;
}

export const PixelCharacter: React.FC<PixelCharacterProps> = ({
  src,
  alt = "Pixel Character",
  size = 'medium',
  animate = false,
  className = ''
}) => {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  return (
    <div className={`relative ${sizeClasses[size]} ${className}`}>
      <img
        src={src}
        alt={alt}
        className={`
          w-full h-full 
          object-contain 
          image-rendering-pixelated
          ${animate ? 'animate-bounce' : ''}
        `}
        style={{
          imageRendering: 'pixelated',
          imageRendering: '-moz-crisp-edges',
          imageRendering: 'crisp-edges'
        }}
      />
    </div>
  );
};
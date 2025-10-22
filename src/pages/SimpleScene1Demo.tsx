import { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Box } from '@react-three/drei';

interface RobloxCharacterProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
}

// Pre-create material to prevent recreation
const material = <meshBasicMaterial color="#f0f0f0" />;

const RobloxCharacter = memo(function RobloxCharacter({ 
  position = [0, 0, 0], 
  rotation = [0, 0, 0] 
}: RobloxCharacterProps) {
  return (
    <group position={position} rotation={rotation}>
      <Box args={[0.5, 1, 0.5]}>
        {material}
      </Box>
    </group>
  );
});

// Simple loading fallback that doesn't use any UI library
const LoadingFallback = () => (
  <div style={{ 
    width: "200px", 
    height: "200px", 
    display: "flex", 
    alignItems: "center", 
    justifyContent: "center",
    background: "#1a1a1a",
    color: "#fff"
  }}>
    Loading...
  </div>
);

export default function SimpleScene1Demo() {
  return (
    <div style={{ 
      width: "100%", 
      height: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center" 
    }}>
      <Suspense fallback={<LoadingFallback />}>
        <Canvas
          frameloop="demand"
          dpr={0.6}
          style={{ 
            width: "200px", 
            height: "200px",
            background: "#87CEEB" 
          }}
          gl={{ 
            powerPreference: "low-power",
            depth: false,
            stencil: false,
            alpha: false,
            antialias: false
          }}
        >
          <RobloxCharacter />
        </Canvas>
      </Suspense>
    </div>
  );
}
import { useEffect, useRef, useState } from 'react';

export default function SimpleScene1Debug() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) {
        setError('Canvas tidak ditemukan');
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setError('Context 2D tidak tersedia');
        return;
      }

      // Simple drawing test
      ctx.fillStyle = '#4CAF50';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#FFF';
      ctx.font = '24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Scene 1 Debug - Canvas Berfungsi!', canvas.width / 2, canvas.height / 2);
      
      setIsLoaded(true);
      console.log('Scene1Debug: Canvas berhasil dirender');
      
    } catch (err) {
      setError(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
      console.error('Scene1Debug Error:', err);
    }
  }, []);

  return (
    <div className="p-4 border-2 border-blue-500 rounded-lg">
      <h2 className="text-xl font-bold mb-4">Scene 1 Debug Component</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <strong>Error:</strong> {error}
        </div>
      )}
      
      {isLoaded && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          <strong>Success:</strong> Canvas berhasil dimuat!
        </div>
      )}
      
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        className="border border-gray-300 rounded"
        style={{ maxWidth: '100%', height: 'auto' }}
      />
      
      <div className="mt-4 text-sm text-gray-600">
        <p>Status: {isLoaded ? 'Loaded' : 'Loading...'}</p>
        <p>Canvas Ref: {canvasRef.current ? 'Available' : 'Not Available'}</p>
      </div>
    </div>
  );
}
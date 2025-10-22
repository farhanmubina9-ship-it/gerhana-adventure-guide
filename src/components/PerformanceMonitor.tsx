import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface PerformanceStats {
  fps: number;
  frameTime: number;
  memoryUsage?: number;
}

export default function PerformanceMonitor() {
  const [stats, setStats] = useState<PerformanceStats>({ fps: 0, frameTime: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let lastFpsUpdate = lastTime;

    const updateStats = () => {
      const currentTime = performance.now();
      const deltaTime = currentTime - lastTime;
      frameCount++;

      // Update FPS every second
      if (currentTime - lastFpsUpdate >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastFpsUpdate));
        const frameTime = Math.round(deltaTime * 100) / 100;
        
        setStats({
          fps,
          frameTime,
          memoryUsage: (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory?.usedJSHeapSize 
            ? Math.round((performance as Performance & { memory?: { usedJSHeapSize: number } }).memory.usedJSHeapSize / 1024 / 1024)
            : undefined
        });

        frameCount = 0;
        lastFpsUpdate = currentTime;
      }

      lastTime = currentTime;
      requestAnimationFrame(updateStats);
    };

    updateStats();

    // Toggle visibility with Ctrl+Shift+P
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setIsVisible(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!isVisible) return null;

  return (
    <Card className="fixed top-4 left-4 p-3 bg-black/80 text-white text-xs font-mono border-green-500/50 z-50">
      <div className="space-y-1">
        <div className="flex justify-between gap-4">
          <span>FPS:</span>
          <span className={stats.fps < 30 ? 'text-red-400' : stats.fps < 50 ? 'text-yellow-400' : 'text-green-400'}>
            {stats.fps}
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span>Frame Time:</span>
          <span className={stats.frameTime > 16.67 ? 'text-red-400' : 'text-green-400'}>
            {stats.frameTime}ms
          </span>
        </div>
        {stats.memoryUsage && (
          <div className="flex justify-between gap-4">
            <span>Memory:</span>
            <span className={stats.memoryUsage > 100 ? 'text-yellow-400' : 'text-green-400'}>
              {stats.memoryUsage}MB
            </span>
          </div>
        )}
      </div>
      <div className="text-xs text-gray-400 mt-2 border-t border-gray-600 pt-1">
        Ctrl+Shift+P to toggle
      </div>
    </Card>
  );
}
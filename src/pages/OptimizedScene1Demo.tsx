import { useState, Suspense, lazy } from 'react';
import { Button } from '@/components/ui/button';
const OptimizedScene1 = lazy(() => import('@/components/OptimizedScene1'));
const PerformanceMonitor = lazy(() => import('@/components/PerformanceMonitor'));

export default function OptimizedScene1Demo() {
  const [gameCompleted, setGameCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);

  const handleSceneComplete = (points: number) => {
    setFinalPoints(points);
    setGameCompleted(true);
  };

  const resetGame = () => {
    setGameCompleted(false);
    setFinalPoints(0);
  };

  return (
    <div className="w-full min-h-screen">
      <div className="mx-auto max-w-[1000px] px-2 md:px-0">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-purple-900">
            <div className="text-center space-y-4">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-400"></div>
              <p className="text-xl text-white font-semibold">Memuat Scene 1...</p>
              <p className="text-sm text-gray-300">Mohon tunggu sebentar</p>
            </div>
          </div>
        }>
          <OptimizedScene1 onSceneComplete={handleSceneComplete} />
          <PerformanceMonitor />
        </Suspense>
        
        {/* Game Completed Card */}
        {gameCompleted && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
            <div className="p-6 bg-white border border-green-200 rounded-lg shadow-2xl max-w-md mx-4">
              <div className="text-center space-y-4">
                <div className="text-5xl">🎉</div>
                <h2 className="text-2xl font-bold text-green-700">
                  Scene 1 Selesai!
                </h2>
                <p className="text-base text-gray-700">
                  Total Poin: <span className="text-green-600 font-bold">{finalPoints}</span>
                </p>
                <div className="flex gap-3 justify-center">
                  <Button
                    onClick={resetGame}
                    size="sm"
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Main Lagi
                  </Button>
                  <Button
                    onClick={() => window.location.href = '/'}
                    variant="outline"
                    size="sm"
                  >
                    Ke Beranda
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
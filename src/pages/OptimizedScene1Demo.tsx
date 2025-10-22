import { useState, Suspense, lazy } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
const OptimizedScene1 = lazy(() => import('@/components/OptimizedScene1'));
const PerformanceMonitor = lazy(() => import('@/components/PerformanceMonitor'));

export default function OptimizedScene1Demo() {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [finalPoints, setFinalPoints] = useState(0);

  const handleSceneComplete = (points: number) => {
    setFinalPoints(points);
    setGameCompleted(true);
    setGameStarted(false);
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameCompleted(false);
    setFinalPoints(0);
  };

  const startGame = () => {
    setGameStarted(true);
    setGameCompleted(false);
  };

  if (gameStarted) {
    return (
      <div className="w-full">
        <div className="mx-auto max-w-[1000px] px-2 md:px-0">
          <Suspense fallback={<div className="text-gray-300 p-4 text-center">Memuat scene...</div>}>
            <OptimizedScene1 onSceneComplete={handleSceneComplete} />
            <PerformanceMonitor />
          </Suspense>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="max-w-2xl mx-auto py-4">
        {/* Header dengan Judul dan Link */}
        <div className="mb-4">
          <div className="mb-2">
            <span className="text-sm font-semibold text-gray-700">🌙 PAI Adventure - Kelas 8</span>
          </div>
          <button 
            onClick={startGame}
            className="text-sm text-gray-600 hover:text-blue-600 transition-colors underline cursor-pointer"
          >
            Mulai Scene 1
          </button>
        </div>

        {/* Game Completed Card */}
        {gameCompleted && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="text-center space-y-3">
              <div className="text-4xl">🎉</div>
              <h2 className="text-xl font-bold text-green-700">
                Scene 1 Selesai!
              </h2>
              <p className="text-sm text-gray-700">
                Total Poin: <span className="text-green-600 font-bold">{finalPoints}</span>
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  onClick={startGame}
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
        )}
      </div>
    </div>
  );
}
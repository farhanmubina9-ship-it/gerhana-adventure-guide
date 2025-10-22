import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Volume2 } from 'lucide-react';

interface SimpleEnhancedScene1Props {
  onChoice: (choice: number) => void;
}

const SimpleEnhancedScene1 = ({ onChoice }: SimpleEnhancedScene1Props) => {
  const [showDialog, setShowDialog] = useState(false);
  const [currentDialog, setCurrentDialog] = useState(0);
  const [radioActive, setRadioActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowDialog(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleRadioClick = () => {
    setRadioActive(true);
    setTimeout(() => {
      setCurrentDialog(1);
      setRadioActive(false);
    }, 2000);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-100">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(100px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes wave {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes moveCloud {
          from { transform: translateX(-50px); }
          to { transform: translateX(200px); }
        }
        .animate-float { animation: float 2s ease-in-out infinite; }
        .animate-pulse-custom { animation: pulse 2s ease-in-out infinite; }
        .animate-slideUp { animation: slideUp 0.8s ease-out forwards; }
        .animate-fadeIn { animation: fadeIn 1s ease-out forwards; }
        .animate-wave { animation: wave 1.5s ease-out forwards; }
        .animate-cloud { animation: moveCloud 20s linear infinite; }
      `}</style>

      {/* Sun Rays Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/4 left-1/2 w-2 h-96 bg-gradient-to-b from-yellow-200/30 to-transparent origin-top animate-pulse-custom"
            style={{
              transform: `rotate(${i * 45}deg)`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        {/* Scene Title */}
        <div className="absolute top-8 animate-slideUp">
          <Card className="px-6 py-3 bg-white/90 backdrop-blur-sm shadow-lg border-2 border-primary/20">
            <h2 className="text-xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              📻 Mendengar Berita Gerhana
            </h2>
            <p className="text-xs text-center text-muted-foreground mt-1">Rumah - Pagi Hari</p>
          </Card>
        </div>

        {/* Living Room Scene */}
        <div className="relative w-full max-w-4xl h-96 mb-32">
          {/* Window with Sun */}
          <div 
            className="absolute top-4 right-8 w-40 h-40 bg-gradient-to-br from-sky-300 to-sky-400 rounded-2xl border-8 border-amber-800 shadow-2xl overflow-hidden animate-slideUp"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full shadow-lg animate-pulse-custom" />
            <div className="absolute top-20 left-2 w-10 h-5 bg-white rounded-full opacity-70 animate-cloud" />
          </div>

          {/* Table */}
          <div 
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-28 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-3xl shadow-2xl animate-slideUp"
            style={{ animationDelay: '0.5s' }}
          >
            <div className="absolute -bottom-16 left-6 w-3 h-16 bg-amber-900 rounded-b" />
            <div className="absolute -bottom-16 right-6 w-3 h-16 bg-amber-900 rounded-b" />
          </div>

          {/* Radio */}
          <div 
            className="absolute bottom-32 left-1/2 -translate-x-1/2 cursor-pointer transition-transform hover:scale-110 animate-slideUp"
            style={{ animationDelay: '0.7s' }}
            onClick={handleRadioClick}
          >
            <div className="relative">
              <div className="w-28 h-20 bg-gradient-to-br from-red-800 to-red-900 rounded-2xl shadow-xl border-4 border-red-950 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="w-2 h-2 bg-red-950/50 rounded-full" />
                  ))}
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-1 h-6 bg-gray-600 rounded-full" />
                <Volume2 className="absolute top-1 right-1 w-3 h-3 text-yellow-400" />
              </div>
              {radioActive && (
                <>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-yellow-400 rounded-full animate-wave" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-yellow-400 rounded-full animate-wave" style={{ animationDelay: '0.3s' }} />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-yellow-400 rounded-full animate-wave" style={{ animationDelay: '0.6s' }} />
                </>
              )}
            </div>
          </div>

          {/* Family Characters */}
          <div 
            className="absolute bottom-28 left-1/4 flex gap-3 animate-slideUp"
            style={{ animationDelay: '0.9s' }}
          >
            <div className="text-5xl animate-float" style={{ animationDelay: '0s' }}>👨</div>
            <div className="text-5xl animate-float" style={{ animationDelay: '0.3s' }}>👩</div>
            <div className="text-4xl animate-float" style={{ animationDelay: '0.6s' }}>👧</div>
            <div className="text-4xl animate-float" style={{ animationDelay: '0.9s' }}>👦</div>
          </div>
        </div>

        {/* Dialog Box */}
        {showDialog && (
          <div className="w-full max-w-3xl animate-slideUp">
            <Card className="p-6 bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20">
              {currentDialog === 0 && (
                <div className="animate-fadeIn">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">📻</div>
                    <div className="flex-1">
                      <div className="font-bold text-lg text-primary mb-2">Radio</div>
                      <p className="text-sm leading-relaxed">
                        📻 Berita Pagi: Hari ini, 8 April 2024, akan terjadi gerhana matahari total yang dapat disaksikan di Indonesia. Masyarakat diimbau untuk melaksanakan salat kusuf.
                      </p>
                    </div>
                  </div>
                  <div className="text-center">
                    <Button
                      onClick={() => setCurrentDialog(1)}
                      className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                    >
                      Lanjutkan →
                    </Button>
                  </div>
                </div>
              )}

              {currentDialog === 1 && (
                <div className="animate-fadeIn">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="text-4xl">👨</div>
                    <div className="flex-1">
                      <div className="font-bold text-lg text-primary mb-2">Ayah</div>
                      <p className="text-sm leading-relaxed">
                        Anak-anak, ini adalah momen istimewa! Gerhana adalah tanda kebesaran Allah SWT. Mari kita bersiap ke masjid untuk melaksanakan salat kusuf bersama-sama.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-center mb-3">💭 Pilih responmu:</p>
                    <Button
                      onClick={() => onChoice(1)}
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-4 hover:bg-primary/5 border-2 hover:border-primary transition-all"
                    >
                      <span className="flex-1 text-sm">
                        Ayah, apa itu salat kusuf? Aku ingin belajar!
                      </span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">+15</span>
                    </Button>
                    <Button
                      onClick={() => onChoice(2)}
                      variant="outline"
                      className="w-full justify-start text-left h-auto p-4 hover:bg-primary/5 border-2 hover:border-primary transition-all"
                    >
                      <span className="flex-1 text-sm">
                        Wah menarik! Ayo langsung siapkan perlengkapan!
                      </span>
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">+10</span>
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>

      {/* Floating Particles */}
      {[...Array(10)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-yellow-300/30 rounded-full animate-float pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
};

export default SimpleEnhancedScene1;

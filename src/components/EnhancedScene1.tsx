import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Volume2 } from 'lucide-react';

interface EnhancedScene1Props {
  onChoice: (choice: number) => void;
}

const EnhancedScene1 = ({ onChoice }: EnhancedScene1Props) => {
  const [showDialog, setShowDialog] = useState(false);
  const [currentDialog, setCurrentDialog] = useState(0);
  const [radioWaves, setRadioWaves] = useState(false);

  useEffect(() => {
    // Show first dialog after 1 second
    const timer = setTimeout(() => setShowDialog(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleRadioClick = () => {
    setRadioWaves(true);
    setTimeout(() => {
      setCurrentDialog(1);
      setRadioWaves(false);
    }, 2000);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-orange-50 via-yellow-50 to-orange-100">
      {/* Animated Sun Rays */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/4 left-1/2 w-2 h-96 bg-gradient-to-b from-yellow-200/30 to-transparent origin-top"
            style={{
              transform: `rotate(${i * 45}deg)`,
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scaleY: [1, 1.2, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Living Room Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Floor */}
        <motion.div
          className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-amber-900/20 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />

        {/* Table */}
        <motion.div
          className="absolute bottom-32 w-96 h-32 bg-gradient-to-b from-amber-800 to-amber-900 rounded-t-3xl shadow-2xl"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Table legs */}
          <div className="absolute -bottom-20 left-8 w-4 h-20 bg-amber-900 rounded-b" />
          <div className="absolute -bottom-20 right-8 w-4 h-20 bg-amber-900 rounded-b" />
        </motion.div>

        {/* Radio on table */}
        <motion.div
          className="absolute bottom-48 cursor-pointer"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
          onClick={handleRadioClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="relative">
            {/* Radio body */}
            <div className="w-32 h-24 bg-gradient-to-br from-red-800 to-red-900 rounded-2xl shadow-xl border-4 border-red-950 flex items-center justify-center">
              {/* Speaker grills */}
              <div className="grid grid-cols-3 gap-1">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-red-950/50 rounded-full" />
                ))}
              </div>
              
              {/* Antenna */}
              <motion.div
                className="absolute -top-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-gray-600 rounded-full"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Volume icon */}
              <Volume2 className="absolute top-2 right-2 w-4 h-4 text-yellow-400" />
            </div>

            {/* Radio waves animation */}
            <AnimatePresence>
              {radioWaves && (
                <>
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-yellow-400 rounded-full"
                      initial={{ width: 0, height: 0, opacity: 1 }}
                      animate={{ 
                        width: 200, 
                        height: 200, 
                        opacity: 0 
                      }}
                      transition={{ 
                        duration: 1.5, 
                        delay: i * 0.3,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Family characters */}
        <motion.div
          className="absolute bottom-32 left-1/4 flex gap-4"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {/* Dad */}
          <motion.div
            className="text-6xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            👨
          </motion.div>
          {/* Mom */}
          <motion.div
            className="text-6xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          >
            👩
          </motion.div>
          {/* Kids */}
          <motion.div
            className="text-5xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          >
            👧
          </motion.div>
          <motion.div
            className="text-5xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
          >
            👦
          </motion.div>
        </motion.div>

        {/* Window with sun */}
        <motion.div
          className="absolute top-20 right-20 w-48 h-48 bg-gradient-to-br from-sky-300 to-sky-400 rounded-2xl border-8 border-amber-800 shadow-2xl overflow-hidden"
          initial={{ scale: 0, rotate: 90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Sun */}
          <motion.div
            className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-yellow-300 to-orange-400 rounded-full shadow-lg"
            animate={{
              scale: [1, 1.1, 1],
              boxShadow: [
                "0 0 20px rgba(251, 191, 36, 0.5)",
                "0 0 40px rgba(251, 191, 36, 0.8)",
                "0 0 20px rgba(251, 191, 36, 0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Clouds */}
          <motion.div
            className="absolute top-24 left-4 w-12 h-6 bg-white rounded-full opacity-70"
            animate={{ x: [0, 150] }}
            transition={{ duration: 20, repeat: Infinity }}
          />
        </motion.div>
      </div>

      {/* Dialog Box */}
      <AnimatePresence>
        {showDialog && (
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-6 bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-primary/20">
              {currentDialog === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-4xl">📻</div>
                    <div className="flex-1">
                      <div className="font-bold text-lg text-primary mb-2">Radio</div>
                      <motion.p
                        className="text-sm leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                      >
                        📻 Berita Pagi: Hari ini, 8 April 2024, akan terjadi gerhana matahari total yang dapat disaksikan di Indonesia. Masyarakat diimbau untuk melaksanakan salat kusuf.
                      </motion.p>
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
                </motion.div>
              )}

              {currentDialog === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-start gap-4 mb-6">
                    <div className="text-4xl">👨</div>
                    <div className="flex-1">
                      <div className="font-bold text-lg text-primary mb-2">Ayah</div>
                      <motion.p
                        className="text-sm leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                      >
                        Anak-anak, ini adalah momen istimewa! Gerhana adalah tanda kebesaran Allah SWT. Mari kita bersiap ke masjid untuk melaksanakan salat kusuf bersama-sama.
                      </motion.p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-center mb-3">💭 Pilih responmu:</p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Button
                        onClick={() => onChoice(1)}
                        variant="outline"
                        className="w-full justify-start text-left h-auto p-4 hover:bg-primary/5 border-2 hover:border-primary"
                      >
                        <span className="flex-1 text-sm">
                          Ayah, apa itu salat kusuf? Aku ingin belajar!
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">+15</span>
                      </Button>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <Button
                        onClick={() => onChoice(2)}
                        variant="outline"
                        className="w-full justify-start text-left h-auto p-4 hover:bg-primary/5 border-2 hover:border-primary"
                      >
                        <span className="flex-1 text-sm">
                          Wah menarik! Ayo langsung siapkan perlengkapan!
                        </span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">+10</span>
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene Title */}
      <motion.div
        className="absolute top-8 left-1/2 -translate-x-1/2"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Card className="px-6 py-3 bg-white/90 backdrop-blur-sm shadow-lg border-2 border-primary/20">
          <h2 className="text-xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            📻 Mendengar Berita Gerhana
          </h2>
          <p className="text-xs text-center text-muted-foreground mt-1">Rumah - Pagi Hari</p>
        </Card>
      </motion.div>

      {/* Floating particles */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-300/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default EnhancedScene1;

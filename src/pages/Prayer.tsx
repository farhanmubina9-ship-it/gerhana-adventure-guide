import PrayerSteps from "@/components/PrayerSteps";
import { useEffect, useState } from "react";
import { getProgress, setPrayerDone } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Prayer() {
  const [done, setDone] = useState(getProgress().prayerDone);
  const [showQuizDialog, setShowQuizDialog] = useState(false);
  const [showPermanentButton, setShowPermanentButton] = useState(false);
  const navigate = useNavigate();
  const handleToggle = () => {
    const next = setPrayerDone(!done);
    setDone(next.prayerDone);
    
    if (!done && next.prayerDone) {
      // Jika baru selesai
      toast({
        title: "Tata Cara Selesai! 🎉",
        description: "Selamat! Tata Cara Salat Gerhana telah dipelajari.",
        duration: 2000,
      });
      setTimeout(() => setShowQuizDialog(true), 2000);
    } else {
      toast({
        title: done ? "Ditandai belum selesai" : "Tata Cara selesai",
        description: "Progres & sertifikat diperbarui.",
        duration: 3000,
      });
    }
  };
  useEffect(() => {
    setDone(getProgress().prayerDone);
  }, []);
  return (
    <main className="min-h-screen">
      <PrayerSteps />
      <div className="container mx-auto px-4 pb-12 -mt-6">
        <div className="flex justify-end">
          <Button
            variant={done ? 'default' : 'outline'}
            onClick={handleToggle}
            className={`${done ? 'bg-gradient-to-r from-secondary to-secondary/80' : ''} transition-all duration-300 hover:scale-105 active:scale-95`}
          >
            {done ? 'Tandai belum selesai' : 'Tandai selesai'}
          </Button>
        </div>
        
        {/* Tombol Lanjut Permanen - muncul 2 detik setelah klik Tetap di Sini */}
        {showPermanentButton && (
          <div className="mt-8 flex justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/quiz')}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2 shadow-lg text-lg px-8 py-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-500 hover:scale-105 active:scale-95 transition-all"
            >
              Lanjut ke Quiz →
            </Button>
          </div>
        )}
        
        <AlertDialog open={showQuizDialog} onOpenChange={setShowQuizDialog}>
          <AlertDialogContent>
            <AlertDialogHeader className="text-center">
              <AlertDialogTitle>🎯 Siap untuk Quiz?</AlertDialogTitle>
              <AlertDialogDescription className="text-center space-y-4 leading-relaxed">
                <p className="text-base">Alhamdulillah! Kamu sudah mempelajari Tata Cara Salat Gerhana.</p>
                <p className="text-base">Sekarang saatnya mengerjakan quiz untuk menguji pemahamanmu.</p>
                <p className="font-medium text-primary text-base">🤲 Mari berdoa dulu agar pengerjaan quiz berjalan lancar!</p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => {
                setShowQuizDialog(false);
                setTimeout(() => setShowPermanentButton(true), 2000);
              }}>Tetap di Sini</AlertDialogCancel>
              <AlertDialogAction onClick={() => navigate('/quiz')}>
                Ya, Lanjut ke Quiz
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </main>
  );
}



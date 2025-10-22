import LearningCard from "@/components/LearningCard";
import { BookOpen, Sun, Clock, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";
import { getProgress, toggleModule } from "@/lib/progress";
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

export default function Materi() {
  const [progress, setProgress] = useState(getProgress());
  const [showNavigationDialog, setShowNavigationDialog] = useState(false);
  const [showPermanentButton, setShowPermanentButton] = useState(false);
  const navigate = useNavigate();
  const learningModules = [
    {
      title: "Pengertian Salat Gerhana",
      description: "Memahami definisi dan jenis-jenis Salat Gerhana",
      icon: BookOpen,
      content: [
        "Salat Gerhana (Shalat Kusuf/Khusuf) adalah salat sunnah muakkad yang dilakukan ketika terjadi gerhana matahari atau bulan",
        "Kusuf adalah gerhana matahari, sedangkan Khusuf adalah gerhana bulan",
        "Disyariatkan sebagai bentuk taqarrub (mendekatkan diri) kepada Allah SWT",
        "Mengingatkan manusia akan kekuasaan Allah yang menciptakan alam semesta",
      ],
      gradient: "from-primary/20 to-primary/5",
    },
    {
      title: "Waktu Pelaksanaan",
      description: "Kapan Salat Gerhana dilaksanakan?",
      icon: Clock,
      content: [
        "Dilaksanakan saat terjadi gerhana matahari atau bulan",
        "Dimulai sejak awal gerhana hingga gerhana berakhir",
        "Sebaiknya dilakukan secara berjamaah di masjid atau mushola",
        "Jika berjamaah, disertai dengan khutbah setelah salat selesai",
      ],
      gradient: "from-secondary/20 to-secondary/5",
    },
    {
      title: "Dalil & Keutamaan",
      description: "Landasan syariat dan hikmah Salat Gerhana",
      icon: Sun,
      content: [
        "Berdasarkan hadist Nabi Muhammad SAW saat terjadi gerhana matahari",
        "Gerhana adalah tanda kebesaran Allah, bukan karena kematian atau kelahiran seseorang",
        "Mengingatkan kita untuk selalu bertakwa dan beribadah kepada Allah",
        "Mendapat pahala besar sebagai bentuk ketaatan kepada sunnah Rasulullah",
      ],
      gradient: "from-accent/20 to-accent/5",
    },
    {
      title: "Hikmah & Pelajaran",
      description: "Pelajaran berharga dari Salat Gerhana",
      icon: Lightbulb,
      content: [
        "Meningkatkan ketakwaan dan kesadaran akan kekuasaan Allah SWT",
        "Mengajarkan kita untuk selalu mengingat Allah dalam setiap keadaan",
        "Fenomena alam adalah ayat-ayat kauniyah yang menunjukkan kebesaran-Nya",
        "Memperkuat ukhuwah islamiyah melalui ibadah berjamaah",
      ],
      gradient: "from-primary/20 via-secondary/15 to-accent/10",
    },
  ];

  const materiIds = ["1", "2", "3", "5"]; // sisakan "4" untuk Tata Cara, "6" untuk Quiz
  const handleToggle = (mappedId: string) => {
    const wasCompleted = progress.completedModules.includes(mappedId);
    const next = toggleModule(mappedId);
    setProgress(next);
    
    if (!wasCompleted) {
      // Jika baru selesai, cek apakah semua materi sudah selesai
      const allMateriCompleted = materiIds.every(id => next.completedModules.includes(id));
      
      if (allMateriCompleted) {
        toast({
          title: "Semua Materi Selesai! 🎉",
          description: "Selamat! Semua materi telah diselesaikan.",
          duration: 2000,
        });
        setTimeout(() => setShowNavigationDialog(true), 2000);
      } else {
        toast({
          title: "Modul selesai",
          description: "Progres & sertifikat diperbarui. Lanjutkan ke modul berikutnya.",
          duration: 1000,
        });
      }
    } else {
      toast({
        title: "Ditandai belum selesai",
        description: "Progres diperbarui. Sertifikat menyesuaikan.",
        duration: 1000,
      });
    }
  };

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  return (
    <main className="min-h-screen py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Materi Pembelajaran
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground">Mari pelajari Salat Gerhana dengan lengkap dan menyenangkan</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {learningModules.map((module, index) => (
            <div key={index} className="relative">
              <LearningCard title={module.title} description={module.description} icon={module.icon} content={module.content} gradient={module.gradient} />
              <div className="mt-4 flex justify-end">
                <Button
                  variant={progress.completedModules.includes(materiIds[index]) ? 'default' : 'outline'}
                  onClick={() => handleToggle(materiIds[index])}
                  className={`${progress.completedModules.includes(materiIds[index]) ? 'bg-gradient-to-r from-secondary to-secondary/80' : ''} transition-all duration-300 hover:scale-105 active:scale-95`}
                >
                  {progress.completedModules.includes(materiIds[index]) ? 'Tandai belum selesai' : 'Tandai selesai'}
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Tombol Lanjut Permanen - muncul 2 detik setelah klik Tetap di Sini */}
        {showPermanentButton && (
          <div className="mt-8 flex justify-center">
            <Button 
              size="lg" 
              onClick={() => navigate('/prayer')}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2 shadow-lg text-lg px-8 py-3 animate-in fade-in-0 slide-in-from-bottom-4 duration-500 hover:scale-105 active:scale-95 transition-all"
            >
              Lanjut ke Tata Cara →
            </Button>
          </div>
        )}
        
        <AlertDialog open={showNavigationDialog} onOpenChange={setShowNavigationDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>🎉 Materi Selesai!</AlertDialogTitle>
              <AlertDialogDescription>
                Selamat! Kamu telah menyelesaikan semua materi pembelajaran Salat Gerhana. 
                Mau lanjut ke Tata Cara Salat Gerhana?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => {
                setShowNavigationDialog(false);
                setTimeout(() => setShowPermanentButton(true), 2000);
              }}>Tetap di Sini</AlertDialogCancel>
              <AlertDialogAction onClick={() => navigate('/prayer')}>
                Ya, Lanjut ke Tata Cara
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </div>
    </main>
  );
}



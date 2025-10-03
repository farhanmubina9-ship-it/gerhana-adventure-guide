import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Circle, Trophy, Star } from "lucide-react";
import { useState } from "react";

interface Module {
  id: string;
  title: string;
  completed: boolean;
}

const ProgressTracker = () => {
  const [modules] = useState<Module[]>([
    { id: "1", title: "Pengertian Salat Gerhana", completed: true },
    { id: "2", title: "Waktu Pelaksanaan", completed: true },
    { id: "3", title: "Dalil & Keutamaan", completed: false },
    { id: "4", title: "Tata Cara Salat", completed: false },
    { id: "5", title: "Hikmah & Pelajaran", completed: false },
    { id: "6", title: "Quiz Akhir", completed: false }
  ]);

  const completedCount = modules.filter(m => m.completed).length;
  const progressPercentage = (completedCount / modules.length) * 100;
  const points = completedCount * 100;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="container mx-auto max-w-4xl">
        <Card className="p-8 shadow-2xl border-2 border-primary/20 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
          <div className="text-center mb-8">
            <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 mb-4">
              <Trophy className="w-12 h-12 text-accent" />
            </div>
            <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Progress Pembelajaran
            </h2>
            <p className="text-muted-foreground text-lg">
              Pantau kemajuan belajarmu dan raih semua pencapaian!
            </p>
          </div>

          {/* Points Display */}
          <div className="flex justify-center gap-6 mb-8">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 min-w-[140px]">
              <div className="text-4xl font-bold text-primary mb-1">{points}</div>
              <div className="text-sm text-muted-foreground font-medium">Total Poin</div>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20 min-w-[140px]">
              <div className="text-4xl font-bold text-secondary mb-1">{completedCount}/{modules.length}</div>
              <div className="text-sm text-muted-foreground font-medium">Modul Selesai</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-foreground">Progress Keseluruhan</span>
              <span className="text-sm font-bold text-primary">{Math.round(progressPercentage)}%</span>
            </div>
            <Progress value={progressPercentage} className="h-3" />
          </div>

          {/* Module List */}
          <div className="space-y-3">
            {modules.map((module, index) => (
              <div
                key={module.id}
                className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                  module.completed
                    ? 'bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/30'
                    : 'bg-muted/30 border-2 border-border hover:border-primary/20'
                }`}
              >
                {module.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 animate-in zoom-in duration-300" />
                ) : (
                  <Circle className="w-6 h-6 text-muted-foreground flex-shrink-0" />
                )}
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${module.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {module.title}
                    </span>
                    {module.completed && (
                      <div className="flex items-center gap-1 text-xs font-bold text-accent">
                        <Star className="w-3 h-3 fill-accent" />
                        +100
                      </div>
                    )}
                  </div>
                </div>

                {module.completed && (
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                    Selesai ✓
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Motivational Message */}
          <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-accent/10 via-accent/5 to-transparent border-l-4 border-accent">
            <p className="text-foreground font-medium">
              {progressPercentage === 100 ? (
                <span className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  Luar biasa! Kamu telah menyelesaikan semua modul! 🎉
                </span>
              ) : progressPercentage >= 50 ? (
                <span className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent" />
                  Hebat! Kamu sudah melewati setengah perjalanan! 💪
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent" />
                  Semangat! Setiap langkah kecil adalah kemajuan besar! 🚀
                </span>
              )}
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ProgressTracker;

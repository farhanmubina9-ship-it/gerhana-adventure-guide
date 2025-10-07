import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Brain, CheckCircle, Flame, Star, Trophy, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { computeBadgeUnlocks, getProgress } from "@/lib/progress";

interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  unlocked: boolean;
  color: string;
}

const AchievementBadges = () => {
  const progress = getProgress();
  const unlocks = computeBadgeUnlocks(progress, 4);
  const badges: AchievementBadge[] = [
    {
      id: "1",
      title: "Pemula Sejati",
      description: "Menyelesaikan modul pertama",
      icon: BookOpen,
      unlocked: unlocks.pemulaSejati,
      color: "from-primary to-primary/80"
    },
    {
      id: "2",
      title: "Siswa Rajin",
      description: "Menyelesaikan 3 modul berturut-turut",
      icon: Flame,
      unlocked: unlocks.siswaRajin,
      color: "from-orange-500 to-red-500"
    },
    {
      id: "3",
      title: "Ahli Teori",
      description: "Menguasai semua materi pembelajaran",
      icon: Brain,
      unlocked: unlocks.ahliTeori,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "4",
      title: "Praktisi Handal",
      description: "Menyelesaikan panduan tata cara",
      icon: CheckCircle,
      unlocked: unlocks.praktisiHandal,
      color: "from-secondary to-secondary/80"
    },
    {
      id: "5",
      title: "Juara Quiz",
      description: "Mendapat nilai sempurna di quiz",
      icon: Zap,
      unlocked: unlocks.juaraQuiz,
      color: "from-yellow-500 to-amber-500"
    },
    {
      id: "6",
      title: "Master PAI",
      description: "Menyelesaikan semua modul dengan sempurna",
      icon: Trophy,
      unlocked: unlocks.masterPAI,
      color: "from-accent to-yellow-500"
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;
  const getTarget = (id: string) => {
    switch (id) {
      case "1":
      case "2":
      case "3":
        return "/materi";
      case "4":
        return "/prayer";
      case "5":
        return "/quiz";
      case "6":
        return "/progress";
      default:
        return "/";
    }
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 mb-4">
            <Award className="w-12 h-12 text-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Koleksi Achievement
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-3 sm:mb-4">
            Kumpulkan semua badge dengan menyelesaikan tantangan pembelajaran!
          </p>
          <Badge variant="outline" className="text-base sm:text-lg px-4 sm:px-6 py-1.5 sm:py-2 border-2 border-primary/30">
            <Star className="w-4 h-4 mr-2 fill-accent text-accent" />
            {unlockedCount}/{badges.length} Badge Terbuka
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {badges.map((badge) => {
            const target = getTarget(badge.id);
            return (
              <Link
                key={badge.id}
                to={target}
                aria-label={`${badge.title} - ${badge.unlocked ? 'Terbuka' : 'Terkunci, klik untuk pelajari'}`}
                className="group"
              >
                <Card
                  className={`relative overflow-hidden transition-all duration-500 cursor-pointer border-2 bg-gradient-to-br from-card to-card/80 shadow-lg hover:shadow-2xl ${
                    badge.unlocked
                      ? 'border-primary/30 hover:border-primary/50'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${badge.color} ${
                      badge.unlocked ? 'opacity-10 group-hover:opacity-20' : 'opacity-5 group-hover:opacity-10'
                    } transition-opacity duration-500`}
                  />

                  <div className="relative p-6 flex flex-col items-center text-center">
                    <div
                      className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-500 bg-gradient-to-br ${badge.color} shadow-lg group-hover:scale-110 group-hover:rotate-6 ${
                        badge.unlocked ? '' : 'saturate-75 opacity-80'
                      }`}
                    >
                      <badge.icon className={`w-10 h-10 ${badge.unlocked ? 'text-white' : 'text-white/90'}`} />
                    </div>

                    <h3
                      className={`text-xl font-bold mb-2 text-foreground`}
                    >
                      {badge.title}
                    </h3>

                    <p className="text-sm text-muted-foreground mb-4">
                      {badge.description}
                    </p>

                    <div className="flex items-center gap-2">
                      {badge.unlocked ? (
                        <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Terbuka!
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="border-primary/40">
                          🔒 Terkunci
                        </Badge>
                      )}
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
          {unlockedCount === 0 && (
            <Card className="md:col-span-2 lg:col-span-3 p-8 border-dashed border-2 text-center text-muted-foreground">
              Belum ada achievement terbuka. Mulai belajar dan selesaikan langkah-langkah untuk membuka badge pertamamu.
            </Card>
          )}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="p-8 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 border-2 border-primary/20">
            <p className="text-lg text-foreground font-medium mb-2">
              💡 <strong>Tips:</strong> Selesaikan setiap modul dengan teliti untuk membuka badge selanjutnya!
            </p>
            <p className="text-muted-foreground">
              Setiap badge adalah simbol pencapaianmu dalam memahami Salat Gerhana
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AchievementBadges;

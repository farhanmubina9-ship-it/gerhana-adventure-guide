import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Brain, CheckCircle, Flame, Star, Trophy, Zap } from "lucide-react";

interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  unlocked: boolean;
  color: string;
}

const AchievementBadges = () => {
  const badges: AchievementBadge[] = [
    {
      id: "1",
      title: "Pemula Sejati",
      description: "Menyelesaikan modul pertama",
      icon: BookOpen,
      unlocked: true,
      color: "from-primary to-primary/80"
    },
    {
      id: "2",
      title: "Siswa Rajin",
      description: "Menyelesaikan 3 modul berturut-turut",
      icon: Flame,
      unlocked: true,
      color: "from-orange-500 to-red-500"
    },
    {
      id: "3",
      title: "Ahli Teori",
      description: "Menguasai semua materi pembelajaran",
      icon: Brain,
      unlocked: false,
      color: "from-purple-500 to-pink-500"
    },
    {
      id: "4",
      title: "Praktisi Handal",
      description: "Menyelesaikan panduan tata cara",
      icon: CheckCircle,
      unlocked: false,
      color: "from-secondary to-secondary/80"
    },
    {
      id: "5",
      title: "Juara Quiz",
      description: "Mendapat nilai sempurna di quiz",
      icon: Zap,
      unlocked: false,
      color: "from-yellow-500 to-amber-500"
    },
    {
      id: "6",
      title: "Master PAI",
      description: "Menyelesaikan semua modul dengan sempurna",
      icon: Trophy,
      unlocked: false,
      color: "from-accent to-yellow-500"
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 mb-4">
            <Award className="w-12 h-12 text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Koleksi Achievement
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-4">
            Kumpulkan semua badge dengan menyelesaikan tantangan pembelajaran!
          </p>
          <Badge variant="outline" className="text-lg px-6 py-2 border-2 border-primary/30">
            <Star className="w-4 h-4 mr-2 fill-accent text-accent" />
            {unlockedCount}/{badges.length} Badge Terbuka
          </Badge>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge) => (
            <Card
              key={badge.id}
              className={`group relative overflow-hidden transition-all duration-500 ${
                badge.unlocked
                  ? 'border-2 border-primary/30 hover:border-primary/50 shadow-lg hover:shadow-2xl bg-gradient-to-br from-card to-card/80'
                  : 'border-2 border-dashed border-border opacity-60 hover:opacity-80 bg-muted/30'
              }`}
            >
              {badge.unlocked && (
                <div className={`absolute inset-0 bg-gradient-to-br ${badge.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
              )}

              <div className="relative p-6 flex flex-col items-center text-center">
                {/* Icon */}
                <div
                  className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-500 ${
                    badge.unlocked
                      ? `bg-gradient-to-br ${badge.color} shadow-lg group-hover:scale-110 group-hover:rotate-6`
                      : 'bg-muted border-2 border-dashed border-border'
                  }`}
                >
                  <badge.icon
                    className={`w-10 h-10 ${
                      badge.unlocked ? 'text-white' : 'text-muted-foreground'
                    }`}
                  />
                </div>

                {/* Title */}
                <h3
                  className={`text-xl font-bold mb-2 ${
                    badge.unlocked ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {badge.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4">
                  {badge.description}
                </p>

                {/* Status Badge */}
                {badge.unlocked ? (
                  <Badge className="bg-gradient-to-r from-primary to-secondary text-white border-0">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Terbuka!
                  </Badge>
                ) : (
                  <Badge variant="outline" className="border-dashed">
                    🔒 Terkunci
                  </Badge>
                )}
              </div>
            </Card>
          ))}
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

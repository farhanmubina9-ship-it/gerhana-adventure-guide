import { Card } from "@/components/ui/card";
import { Sparkles, Heart, Star, Trophy } from "lucide-react";
import achievementBadge from "@/assets/achievement-badge.jpg";

const motivations = [
  {
    icon: Sparkles,
    title: "Tingkatkan Keimanan",
    text: "Salat Gerhana mendekatkan kita kepada Allah SWT dan mengingatkan akan kekuasaan-Nya",
    color: "from-primary to-primary/80"
  },
  {
    icon: Heart,
    title: "Raih Pahala",
    text: "Setiap ibadah yang kita lakukan dengan ikhlas akan mendapat pahala berlipat ganda",
    color: "from-secondary to-secondary/80"
  },
  {
    icon: Star,
    title: "Jadi Teladan",
    text: "Menjadi contoh baik bagi teman-teman dan keluarga dalam menjalankan sunnah Nabi",
    color: "from-accent to-accent/80"
  },
  {
    icon: Trophy,
    title: "Capai Target",
    text: "Selesaikan semua modul pembelajaran dan dapatkan sertifikat PAI Adventure!",
    color: "from-primary via-secondary to-accent"
  }
];

const MotivationSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-3 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 mb-4">
            <img 
              src={achievementBadge} 
              alt="Achievement" 
              className="w-16 h-16 object-cover rounded-xl"
            />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Motivasi Belajar
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mengapa penting mempelajari Salat Gerhana? Temukan motivasimu di sini!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {motivations.map((item, index) => (
            <Card 
              key={index}
              className="group p-6 hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/30 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm overflow-hidden relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative flex gap-4">
                <div className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotivationSection;

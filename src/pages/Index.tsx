import Hero from "@/components/Hero";
import MotivationSection from "@/components/MotivationSection";
import AchievementBadges from "@/components/AchievementBadges";
import { BookOpen, Sun, Clock, Lightbulb, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const learningModules: never[] = [];
  const navigate = useNavigate();

  return (
    <main className="min-h-screen">
      <Hero />
      
      <MotivationSection />
      <AchievementBadges />

      <footer className="py-8 px-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 PAI Adventure - Kelas 8 | Dibuat dengan ❤️ untuk pembelajaran PAI yang lebih menyenangkan
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { getProgress, toggleModule } from "@/lib/progress";

interface LearningCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  content: string[];
  gradient?: string;
  moduleId: string;
}

const LearningCard = ({ title, description, icon: Icon, content, gradient = "from-primary/10 to-secondary/10", moduleId }: LearningCardProps) => {
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const progress = getProgress();
    setIsCompleted(progress.completedModules.includes(moduleId));
  }, [moduleId]);

  const handleToggleComplete = () => {
    toggleModule(moduleId);
    setIsCompleted(!isCompleted);
    // Trigger storage event untuk update komponen lain
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/30 bg-gradient-to-br from-card to-card/50 backdrop-blur-sm overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      
      <CardHeader className="relative">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:from-primary/30 group-hover:to-secondary/30 transition-all duration-300">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl">{title}</CardTitle>
        </div>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
      
      <CardContent className="relative space-y-3">
        {content.map((item, index) => (
          <div 
            key={index}
            className="p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200 border border-border/50"
          >
            <div className="flex gap-3">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-accent to-accent/80 text-accent-foreground font-bold flex items-center justify-center text-sm shadow-sm">
                {index + 1}
              </span>
              <p className="text-foreground leading-relaxed">{item}</p>
            </div>
          </div>
        ))}
        
        <div className="pt-4 border-t border-border/50">
          <Button 
            onClick={handleToggleComplete}
            variant={isCompleted ? "default" : "outline"}
            className={`w-full transition-all duration-300 ${
              isCompleted 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : ''
            }`}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Selesai ✓
              </>
            ) : (
              <>
                <Circle className="w-4 h-4 mr-2" />
                Tandai Selesai
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LearningCard;

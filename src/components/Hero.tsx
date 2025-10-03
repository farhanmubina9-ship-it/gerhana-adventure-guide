import { Button } from "@/components/ui/button";
import { BookOpen, Award } from "lucide-react";
import heroImage from "@/assets/hero-eclipse.jpg";

const Hero = () => {
  const scrollToLearn = () => {
    document.getElementById('materi')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroImage} 
          alt="Eclipse Prayer" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container relative z-10 px-4 py-20 mx-auto text-center">
        <div className="inline-block mb-6 px-6 py-2 bg-accent/20 backdrop-blur-sm rounded-full border border-accent/30">
          <span className="text-sm font-semibold text-accent-foreground">🌙 PAI Adventure - Kelas 8</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-primary to-secondary bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-700">
          Salat Gerhana
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
          Pelajari tata cara dan hikmah Salat Gerhana dengan cara yang menyenangkan dan interaktif
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          <Button 
            size="lg" 
            onClick={scrollToLearn}
            className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg hover:shadow-xl transition-all duration-300 gap-2"
          >
            <BookOpen className="w-5 h-5" />
            Mulai Belajar
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="border-2 border-primary/30 hover:border-primary hover:bg-primary/5 gap-2"
          >
            <Award className="w-5 h-5" />
            Lihat Progress
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

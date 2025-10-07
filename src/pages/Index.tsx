import Hero from "@/components/Hero";
import LearningCard from "@/components/LearningCard";
import PrayerSteps from "@/components/PrayerSteps";
import MotivationSection from "@/components/MotivationSection";
import ProgressTracker from "@/components/ProgressTracker";
import AchievementBadges from "@/components/AchievementBadges";
import QuizSection from "@/components/QuizSection";
import Certificate from "@/components/Certificate";
import { CursorEditor } from "@/components/CursorEditor";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { BookOpen, Sun, Clock, Lightbulb } from "lucide-react";

const Index = () => {
  const learningModules = [
    {
      id: "1",
      title: "Pengertian Salat Gerhana",
      description: "Memahami definisi dan jenis-jenis Salat Gerhana",
      icon: BookOpen,
      content: [
        "Salat Gerhana (Shalat Kusuf/Khusuf) adalah salat sunnah muakkad yang dilakukan ketika terjadi gerhana matahari atau bulan",
        "Kusuf adalah gerhana matahari, sedangkan Khusuf adalah gerhana bulan",
        "Disyariatkan sebagai bentuk taqarrub (mendekatkan diri) kepada Allah SWT",
        "Mengingatkan manusia akan kekuasaan Allah yang menciptakan alam semesta"
      ],
      gradient: "from-primary/20 to-primary/5"
    },
    {
      id: "2",
      title: "Waktu Pelaksanaan",
      description: "Kapan Salat Gerhana dilaksanakan?",
      icon: Clock,
      content: [
        "Dilaksanakan saat terjadi gerhana matahari atau bulan",
        "Dimulai sejak awal gerhana hingga gerhana berakhir",
        "Sebaiknya dilakukan secara berjamaah di masjid atau mushola",
        "Jika berjamaah, disertai dengan khutbah setelah salat selesai"
      ],
      gradient: "from-secondary/20 to-secondary/5"
    },
    {
      id: "3",
      title: "Dalil & Keutamaan",
      description: "Landasan syariat dan hikmah Salat Gerhana",
      icon: Sun,
      content: [
        "Berdasarkan hadist Nabi Muhammad SAW saat terjadi gerhana matahari",
        "Gerhana adalah tanda kebesaran Allah, bukan karena kematian atau kelahiran seseorang",
        "Mengingatkan kita untuk selalu bertakwa dan beribadah kepada Allah",
        "Mendapat pahala besar sebagai bentuk ketaatan kepada sunnah Rasulullah"
      ],
      gradient: "from-accent/20 to-accent/5"
    },
    {
      id: "5",
      title: "Hikmah & Pelajaran",
      description: "Pelajaran berharga dari Salat Gerhana",
      icon: Lightbulb,
      content: [
        "Meningkatkan ketakwaan dan kesadaran akan kekuasaan Allah SWT",
        "Mengajarkan kita untuk selalu mengingat Allah dalam setiap keadaan",
        "Fenomena alam adalah ayat-ayat kauniyah yang menunjukkan kebesaran-Nya",
        "Memperkuat ukhuwah islamiyah melalui ibadah berjamaah"
      ],
      gradient: "from-primary/20 via-secondary/15 to-accent/10"
    }
  ];

  return (
    <main className="min-h-screen">
      <Hero />
      
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold mb-4 text-center">Visual Cursor Editor</h2>
          <CursorEditor />
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4 text-center">NPM Install Simulator</h3>
            <LoadingSpinner />
          </div>
        </div>
      </section>
      
      <section id="materi" className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Materi Pembelajaran
            </h2>
            <p className="text-xl text-muted-foreground">
              Mari pelajari Salat Gerhana dengan lengkap dan menyenangkan
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
            {learningModules.map((module, index) => (
              <LearningCard
                key={index}
                title={module.title}
                description={module.description}
                icon={module.icon}
                content={module.content}
                gradient={module.gradient}
                moduleId={module.id}
              />
            ))}
          </div>
        </div>
      </section>

      <PrayerSteps />
      <MotivationSection />
      <ProgressTracker />
      <AchievementBadges />
      <QuizSection />
      <Certificate />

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

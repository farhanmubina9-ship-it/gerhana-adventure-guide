import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import { useState, useEffect } from "react";
import { getProgress, setPrayerDone } from "@/lib/progress";
import prayerImage from "@/assets/prayer-illustration.jpg";

const steps = [
  {
    step: "Niat",
    arabic: "نَوَيْتُ أَنْ أُصَلِّيَ سُنَّةَ صَلَاةِ الْكُسُوفِ",
    meaning: "Aku niat shalat sunnah gerhana matahari karena Allah Ta'ala",
    category: "Persiapan"
  },
  {
    step: "Takbiratul Ihram",
    arabic: "اَللهُ أَكْبَرُ",
    meaning: "Allah Maha Besar",
    category: "Pembukaan"
  },
  {
    step: "Rukuk Pertama",
    arabic: "سُبْحَانَ رَبِّيَ الْعَظِيْمِ",
    meaning: "Maha Suci Tuhanku Yang Maha Agung (dibaca panjang)",
    category: "Gerakan"
  },
  {
    step: "Sujud Pertama",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    meaning: "Maha Suci Tuhanku Yang Maha Tinggi (dibaca panjang)",
    category: "Gerakan"
  },
  {
    step: "Rakaat Kedua",
    arabic: "",
    meaning: "Ulangi gerakan seperti rakaat pertama dengan bacaan yang panjang",
    category: "Gerakan"
  },
  {
    step: "Tasyahud & Salam",
    arabic: "اَلسَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ",
    meaning: "Semoga keselamatan dan rahmat Allah tercurah kepada kalian",
    category: "Penutup"
  }
];

const PrayerSteps = () => {
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const progress = getProgress();
    setIsCompleted(progress.prayerDone);
  }, []);

  const handleToggleComplete = () => {
    const newState = !isCompleted;
    setPrayerDone(newState);
    setIsCompleted(newState);
    // Trigger storage event untuk update komponen lain
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Tata Cara Salat Gerhana
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ikuti langkah-langkah ini dengan seksama untuk melaksanakan Salat Gerhana dengan benar
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <img 
            src={prayerImage} 
            alt="Prayer Guide" 
            className="w-full h-64 object-cover rounded-2xl shadow-2xl border-4 border-primary/20"
          />
        </div>

        <div className="space-y-4 max-w-4xl mx-auto">
          {steps.map((item, index) => (
            <Card 
              key={index}
              className="group p-6 hover:shadow-xl transition-all duration-300 border-l-4 border-l-primary hover:border-l-secondary bg-gradient-to-r from-card to-card/50 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary text-white font-bold flex items-center justify-center text-xl shadow-lg">
                    {index + 1}
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="text-2xl font-bold text-foreground">{item.step}</h3>
                    <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                      {item.category}
                    </Badge>
                  </div>

                  {item.arabic && (
                    <p className="text-2xl text-right font-arabic leading-relaxed text-primary p-4 bg-primary/5 rounded-lg border border-primary/20">
                      {item.arabic}
                    </p>
                  )}

                  <p className="text-lg text-muted-foreground leading-relaxed italic">
                    "{item.meaning}"
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 max-w-4xl mx-auto">
          <Card className="p-6 bg-gradient-to-r from-accent/10 to-accent/5 border-2 border-accent/30">
            <div className="text-center">
              <div className="text-accent text-2xl mb-2">
                💡
              </div>
              <h4 className="font-bold text-accent mb-3">Catatan Penting</h4>
              <p className="text-foreground leading-relaxed mb-4">
                Salat Gerhana dilakukan dengan 2 rakaat, masing-masing rakaat memiliki 2 rukuk dan 2 sujud. 
                Bacaan dipanjangkan sebagai bentuk taqarrub kepada Allah SWT.
              </p>
              <button 
                onClick={handleToggleComplete}
                className={`text-sm font-medium transition-colors ${
                  isCompleted 
                    ? 'text-green-600 hover:text-green-700' 
                    : 'text-primary hover:text-primary/80'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 inline mr-1" />
                    Selesai ✓
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 inline mr-1" />
                    Tandai Selesai
                  </>
                )}
              </button>
            </div>
          </Card>
          

        </div>
      </div>
    </section>
  );
};

export default PrayerSteps;

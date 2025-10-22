import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import { useState, useEffect } from "react";
import { getProgress, setPrayerDone } from "@/lib/progress";
import prayerImage from "@/assets/prayer-illustration.jpg";
import rukukImage from "@/assets/Sujud.png";
import rukukPhoto from "@/assets/rukuk.jpg";
import takbiratulIhramPhoto from "@/assets/takbiratul ihram.png";
import tasyahudSalamPhoto from "@/assets/tasyahud akhir.png";
import niatPhoto from "@/assets/berdiri.png";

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
    meaning: "Maha Suci Tuhanku Yang Maha Agung",
    category: "Gerakan"
  },
  {
    step: "Sujud Pertama",
    arabic: "سُبْحَانَ رَبِّيَ الْأَعْلَى",
    meaning: "Maha Suci Tuhanku Yang Maha Tinggi",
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
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary text-white font-bold flex items-center justify-center text-xl shadow-lg">
                      {index + 1}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground whitespace-nowrap">{item.step}</h3>
                      <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground text-xs md:text-sm w-fit">
                        {item.category}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                {(item.step === "Niat" || item.step === "Takbiratul Ihram" || item.step === "Rukuk Pertama" || item.step === "Sujud Pertama" || item.step === "Tasyahud & Salam") ? (
                  <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center md:items-start">
                    <div className="w-full md:flex-1 space-y-4 order-2 md:order-1 flex flex-col items-center md:items-end">
                      {item.arabic && (
                        <p className="text-lg md:text-2xl text-center md:text-right font-arabic leading-relaxed text-primary p-3 md:p-4 bg-primary/5 rounded-lg border border-primary/20 w-fit">
                          {item.arabic}
                        </p>
                      )}
                      
                      <p className="text-sm md:text-lg text-muted-foreground leading-relaxed italic text-center md:text-right w-fit">
                        "{item.meaning}"
                      </p>
                    </div>
                    
                    <div className="flex-shrink-0 order-1 md:order-2">
                      {item.step === "Niat" && (
                        <img 
                          src={niatPhoto} 
                          alt="Posisi Niat" 
                          className="w-24 h-48 md:w-36 md:h-[20rem] object-cover object-center rounded-xl shadow-2xl border-4 border-primary/40"
                        />
                      )}
                      {item.step === "Takbiratul Ihram" && (
                        <img 
                          src={takbiratulIhramPhoto} 
                          alt="Posisi Takbiratul Ihram" 
                          className="w-24 h-48 md:w-36 md:h-[20rem] object-cover object-center rounded-xl shadow-2xl border-4 border-primary/40"
                        />
                      )}
                      {item.step === "Rukuk Pertama" && (
                        <img 
                          src={rukukPhoto} 
                          alt="Posisi Rukuk" 
                          className="w-40 h-36 md:w-64 md:h-60 object-cover object-bottom rounded-xl shadow-2xl border-4 border-primary/40"
                        />
                      )}
                      {item.step === "Sujud Pertama" && (
                        <img 
                          src={rukukImage} 
                          alt="Posisi Sujud" 
                          className="w-40 h-36 md:w-64 md:h-60 object-cover object-bottom rounded-xl shadow-2xl border-4 border-primary/40"
                        />
                      )}
                      {item.step === "Tasyahud & Salam" && (
                        <img 
                          src={tasyahudSalamPhoto} 
                          alt="Posisi Tasyahud Akhir" 
                          className="w-40 h-36 md:w-64 md:h-60 object-cover object-center rounded-xl shadow-2xl border-4 border-primary/40"
                        />
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    {item.arabic && (
                      <p className="text-lg md:text-2xl text-right font-arabic leading-relaxed text-primary p-3 md:p-4 bg-primary/5 rounded-lg border border-primary/20">
                        {item.arabic}
                      </p>
                    )}
                    
                    <p className="text-sm md:text-lg text-muted-foreground leading-relaxed italic text-right">
                      "{item.meaning}"
                    </p>
                  </>
                )}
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
              <p className="text-foreground leading-relaxed">
                Salat Gerhana dilakukan dengan 2 rakaat, masing-masing rakaat memiliki 2 rukuk dan 2 sujud. 
                Bacaan dipanjangkan sebagai bentuk taqarrub kepada Allah SWT.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PrayerSteps;
import PrayerSteps from "@/components/PrayerSteps";
import { useEffect, useState } from "react";
import { getProgress, setPrayerDone } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function Prayer() {
  const [done, setDone] = useState(getProgress().prayerDone);
  const handleToggle = () => {
    const next = setPrayerDone(!done);
    setDone(next.prayerDone);
    // Trigger storage event untuk update komponen lain
    window.dispatchEvent(new Event('storage'));
    toast({
      title: next.prayerDone ? "Tata Cara selesai" : "Ditandai belum selesai",
      description: "Progres & sertifikat diperbarui.",
      duration: 2000,
    });
  };
  useEffect(() => {
    setDone(getProgress().prayerDone);
  }, []);
  return (
    <main className="min-h-screen">
      <PrayerSteps />
      <div className="container mx-auto px-4 pb-12 -mt-6">
        <div className="flex justify-end">
          <Button
            variant={done ? 'default' : 'outline'}
            onClick={handleToggle}
            className={done ? 'bg-gradient-to-r from-secondary to-secondary/80' : ''}
          >
            {done ? 'Tandai belum selesai' : 'Tandai selesai'}
          </Button>
        </div>
      </div>
    </main>
  );
}



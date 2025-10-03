import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Download, Share2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Certificate = () => {
  const handleDownload = () => {
    toast({
      title: "Sertifikat Diunduh! 📜",
      description: "Sertifikat berhasil disimpan ke perangkat kamu",
    });
  };

  const handleShare = () => {
    toast({
      title: "Bagikan Pencapaian! 🎉",
      description: "Tunjukkan pencapaianmu kepada teman dan keluarga",
    });
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 via-background to-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <div className="inline-block p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10 mb-4">
            <Award className="w-12 h-12 text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Sertifikat Penghargaan
          </h2>
          <p className="text-xl text-muted-foreground">
            Raih sertifikat ini dengan menyelesaikan semua modul pembelajaran!
          </p>
        </div>

        <Card className="relative overflow-hidden shadow-2xl border-4 border-primary/30 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-br-full" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-secondary/20 to-transparent rounded-tl-full" />
          
          <div className="relative p-12 text-center">
            {/* Header Ornament */}
            <div className="flex justify-center mb-6">
              <div className="p-6 rounded-full bg-gradient-to-br from-accent to-accent/80 shadow-lg">
                <Award className="w-16 h-16 text-white" />
              </div>
            </div>

            {/* Certificate Title */}
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-foreground mb-2">
                Sertifikat Penyelesaian
              </h3>
              <div className="h-1 w-48 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent" />
            </div>

            {/* Body Text */}
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
              Sertifikat ini diberikan kepada
            </p>

            {/* Student Name Placeholder */}
            <div className="mb-8 p-4 border-b-2 border-primary/30">
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                [Nama Siswa]
              </p>
            </div>

            <p className="text-lg text-muted-foreground mb-4 max-w-2xl mx-auto leading-relaxed">
              Telah berhasil menyelesaikan program pembelajaran
            </p>

            <h4 className="text-2xl font-bold text-foreground mb-8">
              "Salat Gerhana - PAI Adventure Kelas 8"
            </h4>

            {/* Achievement Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8 max-w-xl mx-auto">
              <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <div className="text-3xl font-bold text-primary mb-1">100%</div>
                <div className="text-xs text-muted-foreground">Penyelesaian</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20">
                <div className="text-3xl font-bold text-secondary mb-1">6/6</div>
                <div className="text-xs text-muted-foreground">Modul</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                <div className="text-3xl font-bold text-accent mb-1">100</div>
                <div className="text-xs text-muted-foreground">Nilai Quiz</div>
              </div>
            </div>

            {/* Date & Signature Area */}
            <div className="flex justify-between items-end max-w-xl mx-auto mb-8 text-sm">
              <div className="text-left">
                <p className="text-muted-foreground mb-2">Tanggal Penerbitan</p>
                <p className="font-semibold text-foreground">{new Date().toLocaleDateString('id-ID', { 
                  day: 'numeric',
                  month: 'long', 
                  year: 'numeric'
                })}</p>
              </div>
              <div className="text-right">
                <p className="text-muted-foreground mb-2">Instruktur PAI</p>
                <div className="h-12 border-b-2 border-foreground/30 w-32 mb-1" />
                <p className="font-semibold text-foreground">[Nama Guru]</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t-2 border-border">
              <Button
                size="lg"
                onClick={handleDownload}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2 shadow-lg"
              >
                <Download className="w-5 h-5" />
                Unduh Sertifikat
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleShare}
                className="border-2 border-primary/30 hover:border-primary hover:bg-primary/5 gap-2"
              >
                <Share2 className="w-5 h-5" />
                Bagikan
              </Button>
            </div>
          </div>
        </Card>

        {/* Info Box */}
        <div className="mt-8">
          <Card className="p-6 bg-gradient-to-r from-accent/10 to-accent/5 border-2 border-accent/30">
            <p className="text-center text-foreground">
              <strong className="text-accent">💡 Catatan:</strong> Sertifikat akan terbuka setelah kamu menyelesaikan semua modul pembelajaran dan mendapat nilai minimal 80 pada quiz akhir.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Certificate;

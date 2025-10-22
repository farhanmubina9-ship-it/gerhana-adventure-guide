import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Award, Download, Share2, Edit3, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState, useRef } from "react";
import html2canvas from "html2canvas";
import { getProgress } from "@/lib/progress";

type UserProfile = { name: string; kelas: string } | null;

const Certificate = () => {
  const [profile, setProfile] = useState<UserProfile>(null);
  const [progressView, setProgressView] = useState({ percent: 0, materiDone: 0, materiTotal: 4, quizScore: 0 });
  const [teacherName, setTeacherName] = useState("Pak/Bu Guru");
  const [signature, setSignature] = useState<string | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingSignature, setIsEditingSignature] = useState(false);
  const [isLunar, setIsLunar] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const refresh = () => {
      try {
        const raw = localStorage.getItem("user_profile");
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed.name === "string" && typeof parsed.kelas === "string") {
            setProfile({ name: parsed.name, kelas: parsed.kelas });
          } else {
            setProfile(null);
          }
        } else {
          setProfile(null);
        }
      } catch (error) { 
        console.error('Error loading profile:', error);
        setProfile(null); 
      }

      try {
        const p = getProgress();
        const materiIds = ["1", "2", "3", "5"]; // selaras dengan halaman Materi
        const materiDone = materiIds.filter((id) => p.completedModules.includes(id)).length;
        const prayerDone = p.prayerDone ? 1 : 0; // modul 4
        const quizDone = p.quizScore >= 60 ? 1 : 0; // modul 6
        const totalAll = 6;
        const completedAll = materiDone + prayerDone + quizDone;
        const percent = Math.round((completedAll / totalAll) * 100);
        setProgressView({ percent, materiDone: completedAll, materiTotal: totalAll, quizScore: p.quizScore });
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    };

    refresh();
    
    // Check lunar mode
    const checkLunarMode = () => {
      setIsLunar(document.documentElement.classList.contains('theme-lunar'));
    };
    checkLunarMode();
    const observer = new MutationObserver(checkLunarMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    // Load saved teacher data
    const savedTeacher = localStorage.getItem('teacher_name');
    const savedSignature = localStorage.getItem('teacher_signature');
    if (savedTeacher) setTeacherName(savedTeacher);
    if (savedSignature) setSignature(savedSignature);
    
    const onStorage = (e: StorageEvent) => {
      if (e.key === "user_profile" || e.key === "gerhana_progress_v1") refresh();
    };
    const onFocus = () => refresh();
    const onVisibility = () => { if (document.visibilityState === 'visible') refresh(); };
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  // Save teacher name to localStorage when changed
  useEffect(() => {
    localStorage.setItem('teacher_name', teacherName);
  }, [teacherName]);

  // Save signature to localStorage when changed
  useEffect(() => {
    if (signature) {
      localStorage.setItem('teacher_signature', signature);
    }
  }, [signature]);
  const withCaptureMode = async <T,>(fn: () => Promise<T>) => {
    const section = document.getElementById("certificate-capture");
    if (section) {
      section.classList.add("capture-mode", "a4");
      // lock inline size to ensure exact A4 pixels
      const prevStyle = { width: section.style.width, minHeight: section.style.minHeight };
      section.style.width = "794px";
      section.style.minHeight = "1123px";
      await new Promise((r) => setTimeout(r, 0));
      try {
        return await fn();
      } finally {
        section.classList.remove("capture-mode", "a4");
        section.style.width = prevStyle.width;
        section.style.minHeight = prevStyle.minHeight;
      }
    }
    return await fn();
  };

  const handleDownload = async () => {
    try {
      const section = document.getElementById("certificate-capture");
      if (!html2canvas || !section) throw new Error("Capture unavailable");
      const canvas = await withCaptureMode(() => html2canvas(section, { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: null,
        ignoreElements: (element) => {
          return element.classList.contains('no-capture');
        }
      }));
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `sertifikat-${profile?.name || 'siswa'}.png`;
      link.click();
      toast({ title: "Sertifikat Diunduh! 📜", description: "Tersimpan sebagai gambar PNG" });
    } catch (e) {
      toast({ title: "Gagal mengunduh", description: "Silakan coba lagi.", variant: "destructive" });
    }
  };

  const handleShare = async () => {
    try {
      const section = document.getElementById("certificate-capture");
      if (!html2canvas || !section) throw new Error("Capture unavailable");
      const canvas = await withCaptureMode(() => html2canvas(section, { 
        scale: 2, 
        useCORS: true, 
        backgroundColor: null,
        ignoreElements: (element) => {
          return element.classList.contains('no-capture');
        }
      }));
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
      if (!blob) throw new Error("Blob failed");

      const file = new File([blob], `sertifikat-${profile?.name || 'siswa'}.png`, { type: "image/png" });
      const shareText = `🎉 Alhamdulillah! Saya telah menyelesaikan pembelajaran Salat Gerhana dengan nilai ${progressView.quizScore}!\n\n📜 Sertifikat Penyelesaian PAI Adventure Kelas 8\n✅ ${progressView.materiDone}/${progressView.materiTotal} Modul Selesai\n🎯 Pencapaian: ${progressView.percent}%`;
      
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ 
          files: [file], 
          title: "Sertifikat PAI Adventure - Salat Gerhana", 
          text: shareText
        });
      } else {
        // Fallback untuk desktop
        const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        
        // Download sertifikat
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `sertifikat-${profile?.name || 'siswa'}.png`;
        link.click();
        
        // Share ke WhatsApp
        const shareToWA = confirm("Sertifikat telah diunduh!\n\nKlik OK untuk share ke WhatsApp atau Cancel untuk share manual ke Instagram");
        if (shareToWA) {
          window.open(whatsappUrl, '_blank');
        } else {
          alert("Untuk Instagram:\n1. Buka Instagram\n2. Buat Story/Post baru\n3. Pilih foto sertifikat yang sudah diunduh\n4. Tambahkan caption dan bagikan!");
        }
        
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      }
      toast({ title: "Dibagikan! 🎉", description: "Sertifikat berhasil dibagikan ke media sosial." });
    } catch (e) {
      toast({ title: "Gagal membagikan", description: "Coba lagi di HP (HTTPS) atau gunakan Unduh.", variant: "destructive" });
    }
  };

  const getEventPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    document.body.style.overflow = 'hidden';
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      const pos = getEventPos(e);
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      const pos = getEventPos(e);
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000000'; // Selalu hitam di canvas putih
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    document.body.style.overflow = 'auto';
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setSignature(null);
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL('image/png');
      setSignature(dataURL);
      setIsEditingSignature(false);
      toast({ title: "TTD Disimpan!", description: "Tanda tangan berhasil disimpan", duration: 2000 });
    }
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

        <Card id="certificate-capture" className="relative overflow-hidden shadow-2xl border-4 border-primary/30 bg-gradient-to-br from-background via-primary/5 to-secondary/5 mx-auto print-safe-bg">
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
              <p className="text-3xl font-bold text-primary">
                {profile?.name || "[Nama Siswa]"}
              </p>
            </div>

            {profile?.kelas && (
              <p className="text-base text-muted-foreground mb-6">Kelas {profile.kelas}</p>
            )}

            <p className="text-lg text-muted-foreground mb-4 max-w-2xl mx-auto leading-relaxed">
              Telah berhasil menyelesaikan program pembelajaran
            </p>

            <h4 className="text-2xl font-bold text-foreground">
              Salat Gerhana
            </h4>
            <div className="mt-1 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
              PAI ADVENTURE KLS 8
            </div>
            <div className="mt-6" />

            {/* Achievement Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8 max-w-xl mx-auto w-full px-2">
              <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">{progressView.percent}%</div>
                <div className="text-xs text-muted-foreground">Penyelesaian</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20">
                <div className="text-2xl sm:text-3xl font-bold text-secondary mb-1">{progressView.materiDone}/{progressView.materiTotal}</div>
                <div className="text-xs text-muted-foreground">Modul</div>
              </div>
              <div className="p-4 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                <div className="text-2xl sm:text-3xl font-bold text-accent mb-1">{progressView.quizScore}</div>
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
              <div className="text-center">
                <p className="text-muted-foreground mb-2">Instruktur PAI</p>
                <div className="flex justify-center">
                  {signature ? (
                    <img 
                      src={signature} 
                      alt="Tanda Tangan" 
                      className="h-16 w-40 object-contain mb-1" 
                      style={{
                        filter: isLunar ? 'brightness(0) invert(1) contrast(2.5)' : 'contrast(2.5)'
                      }}
                    />
                  ) : (
                    <div className="h-16 border-b-2 border-foreground/30 w-40 mb-1" />
                  )}
                </div>
                <p className="font-semibold text-foreground">{teacherName}</p>
              </div>
            </div>

            {/* Action Buttons (hidden during capture) */}
            <div className="no-capture flex justify-center pt-8 border-t-2 border-border">
              <Button
                size="lg"
                onClick={handleDownload}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all duration-300"
              >
                <Download className="w-5 h-5" />
                Unduh Sertifikat
              </Button>
            </div>
          </div>
        </Card>

        {/* Teacher Edit Section */}
        <div className="mt-8">
          <Card className="p-4 sm:p-6 bg-gradient-to-r from-primary/10 to-secondary/5 border-2 border-primary/30">
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-center">Pengaturan Guru</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6">
              <Button onClick={() => setIsEditingName(true)} variant="outline" className="w-full sm:w-auto text-sm hover:scale-105 active:scale-95 transition-all duration-300">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Nama Guru
              </Button>
              <Button onClick={() => setIsEditingSignature(true)} variant="outline" className="w-full sm:w-auto text-sm hover:scale-105 active:scale-95 transition-all duration-300">
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Tanda Tangan
              </Button>
            </div>
          </Card>
        </div>

        {/* Edit Name Modal */}
        {isEditingName && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="p-4 sm:p-6 w-full max-w-sm">
              <h3 className="text-lg font-bold mb-4">Edit Nama Guru</h3>
              <Input
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                placeholder="Masukkan nama guru"
                className="mb-4"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setIsEditingName(false)} className="flex-1 sm:flex-none">Batal</Button>
                <Button onClick={() => setIsEditingName(false)} className="flex-1 sm:flex-none">Simpan</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Edit Signature Modal */}
        {isEditingSignature && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="p-4 sm:p-6 w-full max-w-sm sm:max-w-md">
              <h3 className="text-lg font-bold mb-4">Edit Tanda Tangan</h3>
              <canvas
                ref={canvasRef}
                width={280}
                height={120}
                className="border-2 border-border rounded-md cursor-crosshair bg-white w-full mb-4 touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                style={{ touchAction: 'none' }}
              />
              <div className="flex flex-col sm:flex-row gap-2 justify-between">
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={clearSignature} className="flex-1 sm:flex-none">
                    <Trash2 className="w-4 h-4 mr-1" />
                    Hapus
                  </Button>
                  <Button size="sm" onClick={saveSignature} className="flex-1 sm:flex-none">
                    <Edit3 className="w-4 h-4 mr-1" />
                    Simpan
                  </Button>
                </div>
                <Button variant="outline" onClick={() => setIsEditingSignature(false)} className="w-full sm:w-auto mt-2 sm:mt-0">Tutup</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Info Box */}
        <div className="mt-8">
          <Card className="p-6 bg-gradient-to-r from-accent/10 to-accent/5 border-2 border-accent/30">
            <div className="text-center">
              <div className="text-accent text-2xl mb-2">
                💡
              </div>
              <h4 className="font-bold text-accent mb-3">Catatan Penting</h4>
              <p className="text-foreground leading-relaxed">
                Sertifikat akan terbuka setelah kamu menyelesaikan semua modul pembelajaran dan mendapat nilai minimal 80 pada quiz akhir.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Certificate;

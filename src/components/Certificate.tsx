import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Award, Download, Share2, Edit, Upload, X, Pen } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useEffect, useState } from "react";
import html2canvas from "html2canvas";
import { getProgress } from "@/lib/progress";

type UserProfile = { name: string; kelas: string } | null;
type TeacherProfile = { name: string } | null;

const Certificate = () => {
  const [profile, setProfile] = useState<UserProfile>(null);
  const [teacher, setTeacher] = useState<TeacherProfile>(null);
  const [isEditingTeacher, setIsEditingTeacher] = useState(false);
  const [teacherName, setTeacherName] = useState('');
  const [signature, setSignature] = useState<string | null>(null);
  const [isEditingSignature, setIsEditingSignature] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [canvasRef, setCanvasRef] = useState<HTMLCanvasElement | null>(null);
  const [progressView, setProgressView] = useState({ percent: 0, materiDone: 0, materiTotal: 4, quizScore: 0 });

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
      } catch { setProfile(null); }

      try {
        const teacherRaw = localStorage.getItem("teacher_profile");
        if (teacherRaw) {
          const parsed = JSON.parse(teacherRaw);
          if (parsed && typeof parsed.name === "string") {
            setTeacher({ name: parsed.name });
          } else {
            setTeacher(null);
          }
        } else {
          setTeacher(null);
        }
      } catch { setTeacher(null); }

      try {
        const signatureData = localStorage.getItem("teacher_signature");
        if (signatureData) {
          setSignature(signatureData);
        } else {
          setSignature(null);
        }
      } catch { setSignature(null); }

      try {
        const p = getProgress();
        const allModuleIds = ["1", "2", "3", "4", "5", "6"];
        const completedModules = allModuleIds.filter(id => {
          if (id === "4") return p.prayerDone;
          if (id === "6") return p.quizScore >= 60;
          return p.completedModules.includes(id);
        }).length;
        const totalAll = 6;
        const percent = Math.round((completedModules / totalAll) * 100);
        setProgressView({ percent, materiDone: completedModules, materiTotal: totalAll, quizScore: p.quizScore });
      } catch {}
    };

    refresh();
    const onStorage = (e: StorageEvent) => {
      if (e.key === "user_profile" || e.key === "teacher_profile" || e.key === "teacher_signature" || e.key === "gerhana_progress_v1") refresh();
    };
    const onCustomStorage = () => refresh();
    const onFocus = () => refresh();
    const onVisibility = () => { if (document.visibilityState === 'visible') refresh(); };
    window.addEventListener('storage', onStorage);
    window.addEventListener('storage', onCustomStorage);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('storage', onCustomStorage);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);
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
      const canvas = await withCaptureMode(() => html2canvas(section, { scale: 2, useCORS: true, backgroundColor: null }));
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
      const canvas = await withCaptureMode(() => html2canvas(section, { scale: 2, useCORS: true, backgroundColor: null }));
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
      if (!blob) throw new Error("Blob failed");

      if (navigator.canShare && navigator.canShare({ files: [new File([blob], "sertifikat.png", { type: "image/png" })] })) {
        const file = new File([blob], `sertifikat-${profile?.name || 'siswa'}.png`, { type: "image/png" });
        await (navigator as any).share({ files: [file], title: "Sertifikat", text: "Lihat sertifikat saya!" });
      } else {
        // Fallback: download on desktop where share is unavailable
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `sertifikat-${profile?.name || 'siswa'}.png`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      }
      toast({ title: "Dibagikan! 🎉", description: "Sertifikat berhasil dibagikan." });
    } catch (e) {
      toast({ title: "Gagal membagikan", description: "Coba lagi di HP (HTTPS) atau gunakan Unduh.", variant: "destructive" });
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
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent gradient-text">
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
              <div className="text-right">
                <p className="text-muted-foreground mb-2">Instruktur PAI</p>
                {signature ? (
                  <div className="w-32 h-12 mb-1 flex items-center justify-center">
                    <img src={signature} alt="Tanda Tangan" className="max-w-full max-h-full object-contain" />
                  </div>
                ) : (
                  <div className="h-12 border-b-2 border-foreground/30 w-32 mb-1" />
                )}
                <p className="font-semibold text-foreground">{teacher?.name || "[Nama Guru]"}</p>
              </div>
            </div>

            {/* Action Buttons (hidden during capture) */}
            <div className="no-capture flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t-2 border-border">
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

        {/* Teacher Settings */}
        <div className="mt-8">
          <Card className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 border-2 border-primary/30">
            <h3 className="text-lg font-semibold text-foreground mb-6 text-center">Pengaturan Guru PAI</h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Nama Guru */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-foreground">Nama Guru</h4>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setIsEditingTeacher(!isEditingTeacher);
                      setTeacherName(teacher?.name || '');
                    }}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    {isEditingTeacher ? 'Batal' : 'Edit'}
                  </Button>
                </div>
                
                {isEditingTeacher ? (
                  <div className="space-y-2">
                    <Input
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      placeholder="Masukkan nama guru..."
                    />
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        if (teacherName.trim()) {
                          localStorage.setItem('teacher_profile', JSON.stringify({ name: teacherName.trim() }));
                          setTeacher({ name: teacherName.trim() });
                        } else {
                          localStorage.removeItem('teacher_profile');
                          setTeacher(null);
                        }
                        setIsEditingTeacher(false);
                        toast({ title: "Nama guru diperbarui!", description: "Sertifikat akan menampilkan nama baru.", duration: 2000 });
                      }}
                    >
                      Simpan
                    </Button>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    <strong>Saat ini:</strong> {teacher?.name || '[Nama Guru]'}
                  </p>
                )}
              </div>

              {/* Tanda Tangan */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-foreground">Tanda Tangan</h4>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingSignature(!isEditingSignature)}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    {isEditingSignature ? 'Batal' : 'Edit'}
                  </Button>
                </div>
                
                {isEditingSignature ? (
                  <div className="space-y-3">
                    {/* Canvas untuk coret */}
                    <div className="border-2 border-dashed border-gray-300 rounded p-2">
                      <canvas
                        ref={setCanvasRef}
                        width={200}
                        height={80}
                        className="border rounded cursor-crosshair bg-white w-full"
                        onMouseDown={(e) => {
                          setIsDrawing(true);
                          const canvas = e.currentTarget;
                          const ctx = canvas.getContext('2d');
                          if (ctx) {
                            const rect = canvas.getBoundingClientRect();
                            const x = (e.clientX - rect.left) * (canvas.width / rect.width);
                            const y = (e.clientY - rect.top) * (canvas.height / rect.height);
                            ctx.beginPath();
                            ctx.moveTo(x, y);
                          }
                        }}
                        onMouseMove={(e) => {
                          if (!isDrawing) return;
                          const canvas = e.currentTarget;
                          const ctx = canvas.getContext('2d');
                          if (ctx) {
                            const rect = canvas.getBoundingClientRect();
                            const x = (e.clientX - rect.left) * (canvas.width / rect.width);
                            const y = (e.clientY - rect.top) * (canvas.height / rect.height);
                            ctx.lineWidth = 2;
                            ctx.lineCap = 'round';
                            ctx.strokeStyle = '#000';
                            ctx.lineTo(x, y);
                            ctx.stroke();
                          }
                        }}
                        onMouseUp={() => setIsDrawing(false)}
                        onMouseLeave={() => setIsDrawing(false)}
                        onTouchStart={(e) => {
                          e.preventDefault();
                          setIsDrawing(true);
                          const canvas = e.currentTarget;
                          const ctx = canvas.getContext('2d');
                          if (ctx && e.touches[0]) {
                            const rect = canvas.getBoundingClientRect();
                            const x = (e.touches[0].clientX - rect.left) * (canvas.width / rect.width);
                            const y = (e.touches[0].clientY - rect.top) * (canvas.height / rect.height);
                            ctx.beginPath();
                            ctx.moveTo(x, y);
                          }
                        }}
                        onTouchMove={(e) => {
                          e.preventDefault();
                          if (!isDrawing) return;
                          const canvas = e.currentTarget;
                          const ctx = canvas.getContext('2d');
                          if (ctx && e.touches[0]) {
                            const rect = canvas.getBoundingClientRect();
                            const x = (e.touches[0].clientX - rect.left) * (canvas.width / rect.width);
                            const y = (e.touches[0].clientY - rect.top) * (canvas.height / rect.height);
                            ctx.lineWidth = 2;
                            ctx.lineCap = 'round';
                            ctx.strokeStyle = '#000';
                            ctx.lineTo(x, y);
                            ctx.stroke();
                          }
                        }}
                        onTouchEnd={() => setIsDrawing(false)}
                      />
                      <p className="text-xs text-muted-foreground mt-1 text-center">
                        <Pen className="w-3 h-3 inline mr-1" />
                        Coret di atas untuk membuat tanda tangan
                      </p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1"
                        onClick={() => {
                          if (canvasRef) {
                            const dataURL = canvasRef.toDataURL();
                            localStorage.setItem('teacher_signature', dataURL);
                            setSignature(dataURL);
                            setIsEditingSignature(false);
                            toast({ title: "Tanda tangan disimpan!", description: "TTD coret berhasil dibuat.", duration: 2000 });
                          }
                        }}
                      >
                        Simpan TTD
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (canvasRef) {
                            const ctx = canvasRef.getContext('2d');
                            if (ctx) {
                              ctx.clearRect(0, 0, canvasRef.width, canvasRef.height);
                            }
                          }
                        }}
                      >
                        Hapus
                      </Button>
                    </div>
                    
                    <div className="border-t pt-2">
                      <p className="text-xs text-muted-foreground mb-2">Atau upload file:</p>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              const result = event.target?.result as string;
                              localStorage.setItem('teacher_signature', result);
                              setSignature(result);
                              setIsEditingSignature(false);
                              toast({ title: "Tanda tangan diperbarui!", description: "TTD file berhasil diupload.", duration: 2000 });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="text-xs"
                      />
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        localStorage.removeItem('teacher_signature');
                        setSignature(null);
                        setIsEditingSignature(false);
                        toast({ title: "Tanda tangan dihapus!", description: "Kembali ke garis TTD default.", duration: 2000 });
                      }}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Hapus Semua TTD
                    </Button>
                  </div>
                ) : (
                  <div>
                    {signature ? (
                      <div className="text-center">
                        <img src={signature} alt="Preview TTD" className="max-w-24 max-h-12 object-contain border rounded mx-auto mb-1" />
                        <p className="text-xs text-muted-foreground">✓ Tersimpan</p>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Belum ada (garis default)</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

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

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [kelas, setKelas] = useState("");
  const [gender, setGender] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !kelas.trim() || !gender) {
      toast({ title: "Lengkapi data", description: "Nama, Kelas, dan Jenis Kelamin wajib diisi", variant: "destructive" });
      return;
    }
    try {
      setSubmitting(true);
      const profile = { name: name.trim(), kelas: kelas.trim(), gender };
      localStorage.setItem("user_profile", JSON.stringify(profile));
      
      // Trigger storage event untuk update komponen lain
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'user_profile',
        newValue: JSON.stringify(profile)
      }));
      
      toast({ title: "Berhasil masuk", description: `${profile.name} - Kelas ${profile.kelas}` });
      
      // Delay sedikit untuk memastikan semua komponen terupdate
      setTimeout(() => {
        navigate("/");
      }, 100);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-md">
        <Card className="p-6 sm:p-8 border-2 border-primary/20 bg-gradient-to-br from-card to-card/80 backdrop-blur-sm">
          <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Masuk</h1>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Nama</Label>
              <Input id="name" placeholder="Nama lengkap" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kelas">Kelas</Label>
              <Input id="kelas" placeholder="Misal: 8A" value={kelas} onChange={(e) => setKelas(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>Jenis Kelamin</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={gender === 'laki-laki' ? 'default' : 'outline'}
                  onClick={() => setGender('laki-laki')}
                  className="w-full"
                >
                  👨 Laki-laki
                </Button>
                <Button
                  type="button"
                  variant={gender === 'perempuan' ? 'default' : 'outline'}
                  onClick={() => setGender('perempuan')}
                  className="w-full"
                >
                  👩 Perempuan
                </Button>
              </div>
            </div>
            <Button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-primary to-secondary">
              {submitting ? "Memproses..." : "Masuk"}
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}



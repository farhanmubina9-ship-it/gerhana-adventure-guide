import { Link, useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import EclipseModeToggle from "@/components/EclipseModeToggle";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

type UserProfile = { name: string; kelas: string } | null;

export default function Header() {
  // Prefetch heavy routes on hover to reduce perceived latency
  const prefetchRoute = (path: string) => {
    switch (path) {
      case "/game":
        import("@/pages/GamePage");
        break;
      case "/scene1-demo":
        import("@/pages/Scene1Demo");
        break;
      case "/optimized-scene1":
        import("@/pages/OptimizedScene1Demo");
        break;
      default:
        break;
    }
  };
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(null);
  const close = () => setOpen(false);
  const navigate = useNavigate();
  const firstName = profile?.name ? profile.name.split(" ")[0] : null;
  const logout = () => {
    try { 
      localStorage.removeItem("user_profile"); 
    } catch (error) {
      console.error('Error removing profile:', error);
    }
    setProfile(null);
    close();
    navigate("/");
  };
  useEffect(() => {
    try {
      const raw = localStorage.getItem("user_profile");
      setProfile(raw ? JSON.parse(raw) : null);
    } catch (error) {
      console.error('Error loading profile:', error);
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === "user_profile") {
        try { 
          setProfile(e.newValue ? JSON.parse(e.newValue) : null); 
        } catch (error) { 
          console.error('Error parsing profile:', error);
          setProfile(null); 
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-semibold" onClick={close}>Gerhana Guide</Link>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-4 text-sm">
          <Link className={cn("hover:text-primary", isActive("/") && "text-primary font-medium")} to="/">Beranda</Link>
          <Link className={cn("hover:text-primary", isActive("/materi") && "text-primary font-medium")} to="/materi">Materi</Link>
          <Link className={cn("hover:text-primary", isActive("/prayer") && "text-primary font-medium")} to="/prayer">Tata Cara</Link>
          <Link className={cn("hover:text-primary", isActive("/quiz") && "text-primary font-medium")} to="/quiz">Quiz</Link>
          <Link className={cn("hover:text-primary", isActive("/game") && "text-primary font-medium")} to="/game" onMouseEnter={() => prefetchRoute('/game')}>Game</Link>
          <Link className={cn("hover:text-primary", isActive("/progress") && "text-primary font-medium")} to="/progress">Progres</Link>
          <Link className={cn("hover:text-primary", isActive("/certificate") && "text-primary font-medium")} to="/certificate">Sertifikat</Link>
        </nav>

        {/* Right controls (kept outside nav) */}
        <div className="flex items-center gap-2">
          <EclipseModeToggle className="text-muted-foreground" />
          {firstName && (
            <span className="hidden md:inline text-sm text-muted-foreground">Halo, {firstName}</span>
          )}
          {firstName && (
            <button
              type="button"
              onClick={logout}
              className="hidden md:inline text-sm text-muted-foreground hover:text-foreground"
            >
              Keluar
            </button>
          )}
          {!profile && (
            <Link
              to="/login"
              className={cn("inline-flex text-sm hover:text-primary", isActive("/login") && "text-primary font-medium")}
              onClick={close}
            >
              Masuk
            </Link>
          )}
          <button
            type="button"
            aria-label="Buka menu"
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-border hover:bg-muted/40"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <div className="md:hidden border-t bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-3 text-sm">
            {firstName && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Halo, {firstName}</span>
                <button onClick={logout} className="text-muted-foreground hover:text-foreground">Keluar</button>
              </div>
            )}
            <Link onClick={close} className={cn("hover:text-primary", isActive("/") && "text-primary font-medium")} to="/">Beranda</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/materi") && "text-primary font-medium")} to="/materi">Materi</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/prayer") && "text-primary font-medium")} to="/prayer">Tata Cara</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/quiz") && "text-primary font-medium")} to="/quiz">Quiz</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/game") && "text-primary font-medium")} to="/game">Game</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/progress") && "text-primary font-medium")} to="/progress">Progres</Link>
            <Link onClick={close} className={cn("hover:text-primary", isActive("/certificate") && "text-primary font-medium")} to="/certificate">Sertifikat</Link>
            {/* Jangan tampilkan Masuk di panel, karena sudah di luar dekat toggle tema */}
          </div>
        </div>
      )}
    </header>
  );
}



import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface Props {
  className?: string;
}

type EclipseMode = "solar" | "lunar";

const STORAGE_KEY = "eclipse-mode";

export default function EclipseModeToggle({ className }: Props) {
  const [mode, setMode] = useState<EclipseMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as EclipseMode | null;
    return saved ?? "solar";
  });

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const cls = mode === "solar" ? "theme-solar" : "theme-lunar";
    root.classList.remove("theme-solar", "theme-lunar");
    root.classList.add(cls);
    if (body) {
      body.classList.remove("theme-solar", "theme-lunar");
      body.classList.add(cls);
    }
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const toggle = () => setMode((m) => (m === "solar" ? "lunar" : "solar"));

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center justify-center h-8 w-8 rounded-md hover:text-primary ${className ?? ""}`}
      aria-label="Ubah warna & suasana"
      title="Ubah warna & suasana"
    >
      {mode === "lunar" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
}



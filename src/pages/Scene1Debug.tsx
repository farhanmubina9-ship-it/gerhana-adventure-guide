import SimpleScene1Debug from "@/components/SimpleScene1Debug";
import Scene1Game from "@/components/Scene1Game";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

export default function Scene1Debug() {
  const navigate = useNavigate();
  const [showOriginal, setShowOriginal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a2e] to-[#16213e] py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-6 flex gap-4">
          <Button
            onClick={() => navigate('/game')}
            variant="outline"
            className="gap-2 bg-white/10 hover:bg-white/20 text-white border-white/30"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Game
          </Button>
          
          <Button
            onClick={() => setShowOriginal(!showOriginal)}
            variant="outline"
            className="gap-2 bg-white/10 hover:bg-white/20 text-white border-white/30"
          >
            {showOriginal ? 'Tampilkan Debug' : 'Tampilkan Original'}
          </Button>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-white mb-4">Scene 1 Debug Page</h1>
          <p className="text-white/80 mb-4">
            Halaman ini untuk debugging masalah Scene1Demo. Gunakan tombol di atas untuk beralih antara versi debug dan original.
          </p>
        </div>
        
        <div className="flex justify-center">
          {showOriginal ? (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 text-center">Scene1Game Original</h2>
              <Scene1Game />
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-bold text-white mb-4 text-center">Simple Debug Component</h2>
              <SimpleScene1Debug />
            </div>
          )}
        </div>
        
        <div className="mt-6 text-center text-white/70 text-sm">
          <p>💡 Debug info: Periksa console browser untuk error messages</p>
        </div>
      </div>
    </div>
  );
}
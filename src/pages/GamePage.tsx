import MasjidGame from "@/components/MasjidGame";
import OptimizedScene1Demo from "./Scene1Demo";

export default function GamePage() {
  return (
    <main className="min-h-screen py-6 px-2 md:py-10 md:px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <OptimizedScene1Demo />
        <div className="mt-8">
          <MasjidGame />
        </div>
      </div>
    </main>
  );
}
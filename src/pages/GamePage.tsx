import MasjidGame from "@/components/MasjidGame";

export default function GamePage() {
  return (
    <main className="min-h-screen py-4 px-1 sm:py-6 sm:px-2 md:py-10 md:px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto max-w-full">
        <MasjidGame />
      </div>
    </main>
  );
}
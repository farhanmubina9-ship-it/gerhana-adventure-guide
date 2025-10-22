import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Materi from "./pages/Materi";
import Prayer from "./pages/Prayer";
import ProgressPage from "./pages/ProgressPage";
import QuizPage from "./pages/QuizPage";
import CertificatePage from "./pages/CertificatePage";
import Login from "./pages/Login";
const GamePage = lazy(() => import("./pages/GamePage"));
const Scene1Demo = lazy(() => import("./pages/Scene1Demo"));
const OptimizedScene1Demo = lazy(() => import("./pages/OptimizedScene1Demo"));
import Header from "@/components/Header";
import InstallPrompt from "@/components/InstallPrompt";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Header />
        <Suspense fallback={<div className="p-8 text-center">Memuat...</div>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/materi" element={<Materi />} />
            <Route path="/prayer" element={<Prayer />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/certificate" element={<CertificatePage />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="/scene1-demo" element={<Scene1Demo />} />
            <Route path="/optimized-scene1" element={<OptimizedScene1Demo />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <InstallPrompt />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

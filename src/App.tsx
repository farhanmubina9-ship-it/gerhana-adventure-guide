import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Materi from "./pages/Materi";
import Prayer from "./pages/Prayer";
import ProgressPage from "./pages/ProgressPage";
import QuizPage from "./pages/QuizPage";
import CertificatePage from "./pages/CertificatePage";
import Login from "./pages/Login";
import Header from "@/components/Header";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/materi" element={<Materi />} />
          <Route path="/prayer" element={<Prayer />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/certificate" element={<CertificatePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

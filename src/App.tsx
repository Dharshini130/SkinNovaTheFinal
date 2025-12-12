import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { TranslationProvider } from "./contexts/TranslationContext";
import Home from "./pages/Home";
import ImageUpload from "./pages/ImageUpload";
import SymptomChecker from "./pages/SymptomChecker";
import Results from "./pages/Results";
import Chatbot from "./pages/Chatbot";
import DoctorLocator from "./pages/DoctorLocator";
import UserHistory from "./pages/UserHistory";
import Feedback from "./pages/Feedback";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <TranslationProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Navigation />
          <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<ImageUpload />} />
          <Route path="/symptoms" element={<SymptomChecker />} />
          <Route path="/results" element={<Results />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/locator" element={<DoctorLocator />} />
          <Route path="/history" element={<UserHistory />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TranslationProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

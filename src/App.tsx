import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import ChatAI from "./pages/ChatAI";
import NotFound from "./pages/NotFound";
import CarRental from "./pages/services/CarRental";
import BusServices from "./pages/services/BusServices";
import TempoTraveller from "./pages/services/TempoTraveller";
import TourPackages from "./pages/services/TourPackages";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/car-rental" element={<CarRental />} />
          <Route path="/services/bus-services" element={<BusServices />} />
          <Route path="/services/tempo-traveller" element={<TempoTraveller />} />
          <Route path="/services/tour-packages" element={<TourPackages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/chat" element={<ChatAI />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

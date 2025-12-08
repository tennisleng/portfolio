import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SelfAssessment from "./pages/SelfAssessment";
import JobPortfolio from "./pages/JobPortfolio";
import CrisisPoster from "./pages/CrisisPoster";
import CommunityToolkit from "./pages/CommunityToolkit";

import NotFound from "./pages/NotFound";
import ScrollToHash from "./components/ScrollToHash";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/portfolio">
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/self-assessment" element={<SelfAssessment />} />
          <Route path="/job-portfolio" element={<JobPortfolio />} />
          <Route path="/crisis-poster" element={<CrisisPoster />} />
          <Route path="/community-toolkit" element={<CommunityToolkit />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

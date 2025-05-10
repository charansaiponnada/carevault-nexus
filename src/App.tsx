
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Dashboard } from "./pages/Dashboard";
import { DoctorDashboard } from "./pages/DoctorDashboard";
import { InsuranceDashboard } from "./pages/InsuranceDashboard";
import { RecordDetails } from "./pages/RecordDetails";
import { Records } from "./pages/Records";
import { Profile } from "./pages/Profile";
import { Appointments } from "./pages/Appointments";
import { ClaimSubmission } from "./pages/ClaimSubmission";
import { Claims } from "./pages/Claims";
import { Bills } from "./pages/Bills";
import { ReportsPage } from "./pages/ReportsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="min-h-screen bg-background">
          <Header />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            
            {/* Patient routes */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/submit-claim" element={<ClaimSubmission />} />
            <Route path="/bills" element={<Bills />} />
            <Route path="/reports" element={<ReportsPage />} />
            
            {/* Doctor routes */}
            <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
            
            {/* Insurance routes */}
            <Route path="/insurance-dashboard" element={<InsuranceDashboard />} />
            <Route path="/claims" element={<Claims />} />
            
            {/* Shared routes */}
            <Route path="/records" element={<Records />} />
            <Route path="/records/:id" element={<RecordDetails />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/profile" element={<Profile />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

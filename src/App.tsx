
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Header } from "./components/Header";
import { Dashboard } from "./pages/Dashboard";
import { DoctorDashboard } from "./pages/DoctorDashboard";
import { InsuranceDashboard } from "./pages/InsuranceDashboard";
import { RecordDetails } from "./pages/RecordDetails";
import { Records } from "./pages/Records";
import { Profile } from "./pages/Profile";
import { Appointments } from "./pages/Appointments";
import { Login } from "./pages/Login";
import { SignUp } from "./pages/SignUp";
import { ClaimSubmission } from "./pages/ClaimSubmission";
import { Claims } from "./pages/Claims";
import { Bills } from "./pages/Bills";
import { ReportsPage } from "./pages/ReportsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Header />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              
              {/* Patient routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute allowedRoles={["patient"]}>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/submit-claim" 
                element={
                  <ProtectedRoute allowedRoles={["patient"]}>
                    <ClaimSubmission />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/bills" 
                element={
                  <ProtectedRoute allowedRoles={["patient"]}>
                    <Bills />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/reports" 
                element={
                  <ProtectedRoute allowedRoles={["patient"]}>
                    <ReportsPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Doctor routes */}
              <Route 
                path="/doctor-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={["doctor"]}>
                    <DoctorDashboard />
                  </ProtectedRoute>
                } 
              />
              
              {/* Insurance routes */}
              <Route 
                path="/insurance-dashboard" 
                element={
                  <ProtectedRoute allowedRoles={["insurance"]}>
                    <InsuranceDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/claims" 
                element={
                  <ProtectedRoute allowedRoles={["insurance"]}>
                    <Claims />
                  </ProtectedRoute>
                } 
              />
              
              {/* Shared routes with role-based access */}
              <Route 
                path="/records" 
                element={
                  <ProtectedRoute>
                    <Records />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/records/:id" 
                element={
                  <ProtectedRoute>
                    <RecordDetails />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/appointments" 
                element={
                  <ProtectedRoute>
                    <Appointments />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

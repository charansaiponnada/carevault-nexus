
import { Button } from "@/components/ui/button";
import { UserCircle, Calendar, FileText, Activity, ClipboardList, PlusCircle, FileBarChart, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";

export const MainNav = () => {
  const { user } = useAuth();
  const userRole = user?.role || "patient";
  const isMobile = useIsMobile();

  // Navigation items based on user role
  const renderNavItems = () => {
    switch (userRole) {
      case "doctor":
        return (
          <>
            <Link to="/doctor-dashboard">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Activity className="h-4 w-4 mr-2" />
                {!isMobile && "Dashboard"}
              </Button>
            </Link>
            <Link to="/appointments">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Calendar className="h-4 w-4 mr-2" />
                {!isMobile && "Appointments"}
              </Button>
            </Link>
            <Link to="/records">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                {!isMobile && "Patient Records"}
              </Button>
            </Link>
          </>
        );

      case "insurance":
        return (
          <>
            <Link to="/insurance-dashboard">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Activity className="h-4 w-4 mr-2" />
                {!isMobile && "Dashboard"}
              </Button>
            </Link>
            <Link to="/claims">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <ClipboardList className="h-4 w-4 mr-2" />
                {!isMobile && "Claims"}
              </Button>
            </Link>
            <Link to="/policies">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                {!isMobile && "Policies"}
              </Button>
            </Link>
          </>
        );

      default: // patient
        return (
          <>
            <Link to="/dashboard">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Activity className="h-4 w-4 mr-2" />
                {!isMobile && "Dashboard"}
              </Button>
            </Link>
            <Link to="/appointments">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Calendar className="h-4 w-4 mr-2" />
                {!isMobile && "Appointments"}
              </Button>
            </Link>
            <Link to="/records">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                {!isMobile && "Records"}
              </Button>
            </Link>
            <Link to="/bills">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <DollarSign className="h-4 w-4 mr-2" />
                {!isMobile && "Bills"}
              </Button>
            </Link>
            <Link to="/reports">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileBarChart className="h-4 w-4 mr-2" />
                {!isMobile && "Reports"}
              </Button>
            </Link>
            <Link to="/submit-claim">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <PlusCircle className="h-4 w-4 mr-2" />
                {!isMobile && "New Claim"}
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <UserCircle className="h-4 w-4 mr-2" />
                {!isMobile && "Profile"}
              </Button>
            </Link>
          </>
        );
    }
  };

  return <nav className="flex items-center space-x-2 lg:space-x-6 mx-2 md:mx-6 overflow-x-auto no-scrollbar">{renderNavItems()}</nav>;
};

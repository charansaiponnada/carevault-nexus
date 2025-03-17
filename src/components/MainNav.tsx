
import { Button } from "@/components/ui/button";
import { UserCircle, Calendar, FileText, Activity, ClipboardList, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const MainNav = () => {
  const { user } = useAuth();
  const userRole = user?.role || "patient";

  // Navigation items based on user role
  const renderNavItems = () => {
    switch (userRole) {
      case "doctor":
        return (
          <>
            <Link to="/doctor-dashboard">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Activity className="h-4 w-4 mr-2" />
                Dashboard
              </Button>
            </Link>
            <Link to="/appointments">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Calendar className="h-4 w-4 mr-2" />
                Appointments
              </Button>
            </Link>
            <Link to="/records">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                Patient Records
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
                Dashboard
              </Button>
            </Link>
            <Link to="/claims">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <ClipboardList className="h-4 w-4 mr-2" />
                Claims
              </Button>
            </Link>
            <Link to="/policies">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                Policies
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
                Dashboard
              </Button>
            </Link>
            <Link to="/appointments">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <Calendar className="h-4 w-4 mr-2" />
                Appointments
              </Button>
            </Link>
            <Link to="/records">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <FileText className="h-4 w-4 mr-2" />
                Records
              </Button>
            </Link>
            <Link to="/submit-claim">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <PlusCircle className="h-4 w-4 mr-2" />
                New Claim
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
                <UserCircle className="h-4 w-4 mr-2" />
                Profile
              </Button>
            </Link>
          </>
        );
    }
  };

  return <nav className="flex items-center space-x-4 lg:space-x-6 mx-6">{renderNavItems()}</nav>;
};

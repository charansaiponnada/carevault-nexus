
import { Button } from "@/components/ui/button";
import { UserCircle, Calendar, FileText, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export const MainNav = () => {
  return (
    <nav className="flex items-center space-x-4 lg:space-x-6 mx-6">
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
      <Link to="/profile">
        <Button variant="ghost" className="text-medical-blue hover:text-medical-green">
          <UserCircle className="h-4 w-4 mr-2" />
          Profile
        </Button>
      </Link>
    </nav>
  );
};

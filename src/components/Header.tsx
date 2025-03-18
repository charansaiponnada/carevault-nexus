
import { Button } from "@/components/ui/button";
import { MainNav } from "./MainNav";
import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { UserCircle, LogOut } from "lucide-react";

export const Header = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="flex items-center space-x-2">
          <Link to="/">
            <div className="flex items-center space-x-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-8 w-8 text-medical-blue"
              >
                <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" />
                <path d="M12 8V16M8 12H16" />
              </svg>
              <span className="text-2xl font-bold text-medical-blue tracking-tight">MedBridge</span>
            </div>
          </Link>
        </div>
        {isAuthenticated && <MainNav />}
        
        <div className="ml-auto flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 border rounded-full px-3 py-1">
                <UserCircle className="h-5 w-5 text-medical-blue" />
                <span className="text-sm font-medium">{user?.first_name} {user?.last_name} ({user?.role})</span>
              </div>
              <Button 
                variant="outline" 
                className="text-medical-blue hover:text-medical-green"
                onClick={() => logout()}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" className="text-medical-blue hover:text-medical-green">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-medical-blue hover:bg-medical-green transition-colors">Sign up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

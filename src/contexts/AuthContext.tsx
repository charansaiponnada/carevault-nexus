
import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

export type UserRole = "patient" | "doctor" | "insurance";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem("medbridge_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const login = (email: string, password: string, role: UserRole) => {
    // Mock authentication - in a real app, this would validate against a backend
    // For demo purposes, we'll accept any credentials and set the role
    
    const mockUsers: Record<UserRole, User> = {
      patient: { id: "p1", name: "John Doe", email, role: "patient" },
      doctor: { id: "d1", name: "Dr. Sarah Wilson", email, role: "doctor" },
      insurance: { id: "i1", name: "Alex Smith", email, role: "insurance" }
    };
    
    const newUser = mockUsers[role];
    setUser(newUser);
    setIsAuthenticated(true);
    
    // Store in localStorage for persistence
    localStorage.setItem("medbridge_user", JSON.stringify(newUser));
    
    toast({
      title: "Login Successful",
      description: `Welcome, ${newUser.name}!`,
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("medbridge_user");
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully.",
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

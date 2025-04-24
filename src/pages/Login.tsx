
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
});

export const Login = () => {
  const { isAuthenticated, user, login } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const isMobile = useIsMobile();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange", // Validate fields on change for faster feedback
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (isLoading) return; // Prevent multiple submissions
    
    setIsLoading(true);
    try {
      // Show immediate feedback
      toast({
        title: "Logging in...",
        description: "Please wait while we authenticate you.",
      });
      
      await login(values.email, values.password);
      
      // Navigate is handled by AuthContext's isAuthenticated redirect
    } catch (error) {
      console.error("Login error:", error);
      // Error handling is done in the login function in AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  // Redirect authenticated users based on their role
  if (isAuthenticated && user) {
    if (user.role === "doctor") {
      return <Navigate to="/doctor-dashboard" />;
    } else if (user.role === "insurance") {
      return <Navigate to="/insurance-dashboard" />;
    } else {
      return <Navigate to="/dashboard" />;
    }
  }

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-4rem)] py-8 px-4 sm:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-xl sm:text-2xl font-bold text-medical-blue">Sign in to MedBridge</CardTitle>
          <CardDescription>
            Enter your email and password to access your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="john@example.com" 
                        {...field} 
                        autoComplete="email"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="******" 
                        {...field} 
                        autoComplete="current-password"
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <Button 
                type="submit" 
                className="w-full bg-medical-blue hover:bg-medical-green transition-colors duration-200" 
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>
          </Form>
          
          {/* Add test credentials helper section */}
          <div className="mt-6 p-3 border rounded-md bg-muted/50">
            <p className="text-sm font-medium mb-2">Test Credentials:</p>
            <ul className="text-xs space-y-1 text-muted-foreground">
              <li>Patient: patient.patel@gmail.com / abcd@123</li>
              <li>Doctor: doctor.sharma@gmail.com / abcd@123</li>
              <li>Insurance: agent.singh@gmail.com / abcd@123</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account? <Link to="/signup" className="text-medical-blue hover:underline">Sign up</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

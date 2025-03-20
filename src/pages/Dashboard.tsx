
import { useAuth } from "@/contexts/AuthContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { MedicalRecords } from "@/components/dashboard/MedicalRecords";
import { RecordsTab } from "@/components/dashboard/RecordsTab";
import { UpcomingAppointments } from "@/components/appointments/UpcomingAppointments";
import { RecommendationSystem } from "@/components/dashboard/RecommendationSystem";
import { Battery, Calendar, FileCheck, Activity, DollarSign, FileText } from "lucide-react";
import { MedicalBills } from "@/components/dashboard/MedicalBills";
import { MedicalReports } from "@/components/dashboard/MedicalReports";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  // This would ideally come from the user's medical records
  const userCondition = "Diabetes"; // Example condition
  
  return (
    <div className="container py-8 px-4 sm:px-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-medical-blue">Welcome back, {user ? `${user.first_name} ${user.last_name}` : "Patient"}</h1>
        <p className="text-muted-foreground">Here's an overview of your health information and activity.</p>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/profile")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Health Score
            </CardTitle>
            <Battery className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82/100</div>
            <p className="text-xs text-muted-foreground">
              +2 from last checkup
            </p>
            <div className="mt-2 h-2 w-full rounded-full bg-gray-200">
              <div className="h-2 rounded-full bg-green-500" style={{ width: "82%" }}></div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/appointments")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Appointments
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Next: Dr. Smith on Jun 15
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/records")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Medical Records
            </CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Last updated: 3 days ago
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate("/bills")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Medications
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Next refill: Jun 22
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="w-full overflow-x-auto justify-start sm:justify-center">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="records">Records</TabsTrigger>
          <TabsTrigger value="bills">Bills</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-8">
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
            <UpcomingAppointments />
            {isMobile ? (
              <div className="space-y-4">
                <MedicalRecords />
                <MedicalBills />
              </div>
            ) : (
              <>
                <MedicalRecords />
              </>
            )}
          </div>
          
          {!isMobile && (
            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
              <MedicalBills />
              <MedicalReports />
            </div>
          )}
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your health-related activities in the past 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentActivity />
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="appointments">
          <UpcomingAppointments />
        </TabsContent>
        
        <TabsContent value="records">
          <RecordsTab />
        </TabsContent>
        
        <TabsContent value="bills">
          <MedicalBills fullView={true} />
        </TabsContent>
        
        <TabsContent value="reports">
          <MedicalReports fullView={true} />
        </TabsContent>
        
        <TabsContent value="recommendations">
          <RecommendationSystem condition={userCondition} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

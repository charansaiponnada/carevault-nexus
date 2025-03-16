
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, FileText } from "lucide-react";

export const DoctorDashboard = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Doctor Dashboard</h1>
        <p className="text-muted-foreground">Manage your patients and appointments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Today's Appointments</h2>
            <Calendar className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">8</p>
          <p className="text-sm text-muted-foreground">Scheduled patients</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Total Patients</h2>
            <Users className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">156</p>
          <p className="text-sm text-muted-foreground">Active patients</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Pending Reports</h2>
            <FileText className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">3</p>
          <p className="text-sm text-muted-foreground">Reports to review</p>
        </Card>
      </div>
    </div>
  );
};

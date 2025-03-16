
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, FileText, Bell, Star } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const DoctorDashboard = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Doctor Dashboard</h1>
        <p className="text-muted-foreground">Manage your patients and appointments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
            <h2 className="text-xl font-semibold">Trust Score</h2>
            <Star className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">4.8</p>
          <p className="text-sm text-muted-foreground">Based on 120 reviews</p>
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

      <Tabs defaultValue="appointments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="appointments">Upcoming Appointments</TabsTrigger>
          <TabsTrigger value="records">Patient Records</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Sarah Johnson</TableCell>
                  <TableCell>09:00 AM</TableCell>
                  <TableCell>Check-up</TableCell>
                  <TableCell>Confirmed</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Mike Peterson</TableCell>
                  <TableCell>10:30 AM</TableCell>
                  <TableCell>Follow-up</TableCell>
                  <TableCell>Pending</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="records" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead>Diagnosis</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>John Smith</TableCell>
                  <TableCell>2024-03-15</TableCell>
                  <TableCell>Hypertension</TableCell>
                  <TableCell>Under Treatment</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Emma Davis</TableCell>
                  <TableCell>2024-03-10</TableCell>
                  <TableCell>Diabetes Type 2</TableCell>
                  <TableCell>Stable</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <Bell className="h-5 w-5 text-medical-blue mt-1" />
                <div>
                  <p className="font-medium">New Test Results Available</p>
                  <p className="text-sm text-muted-foreground">Blood work results for Sarah Johnson are ready for review</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <Bell className="h-5 w-5 text-medical-blue mt-1" />
                <div>
                  <p className="font-medium">Appointment Reminder</p>
                  <p className="text-sm text-muted-foreground">Follow-up with Mike Peterson tomorrow at 10:30 AM</p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

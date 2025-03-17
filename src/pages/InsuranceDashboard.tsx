
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, FileCheck, AlertTriangle, Bell, Users } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const InsuranceDashboard = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Insurance Dashboard</h1>
        <p className="text-muted-foreground">Monitor claims and policy status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Active Claims</h2>
            <FileCheck className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">24</p>
          <p className="text-sm text-muted-foreground">Claims in process</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Pending Review</h2>
            <AlertTriangle className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">12</p>
          <p className="text-sm text-muted-foreground">Claims to review</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Active Policies</h2>
            <Users className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">890</p>
          <p className="text-sm text-muted-foreground">Current month</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Total Processed</h2>
            <DollarSign className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">142</p>
          <p className="text-sm text-muted-foreground">Claims this month</p>
        </Card>
      </div>

      <div className="mb-6">
        <Link to="/claims">
          <Button className="bg-medical-blue hover:bg-medical-green transition-colors">
            Manage All Claims
          </Button>
        </Link>
      </div>

      <Tabs defaultValue="claims" className="space-y-4">
        <TabsList>
          <TabsTrigger value="claims">Claim Requests</TabsTrigger>
          <TabsTrigger value="policies">Policy Management</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="claims" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient Name</TableHead>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Robert Brown</TableCell>
                  <TableCell>CLM-2024-001</TableCell>
                  <TableCell>$1,500</TableCell>
                  <TableCell>Pending Review</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Lisa Wilson</TableCell>
                  <TableCell>CLM-2024-002</TableCell>
                  <TableCell>$2,800</TableCell>
                  <TableCell>Approved</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="policies" className="space-y-4">
          <Card className="p-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Premium</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>POL-2024-156</TableCell>
                  <TableCell>Family Plan</TableCell>
                  <TableCell>$350/month</TableCell>
                  <TableCell>Active</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>POL-2024-157</TableCell>
                  <TableCell>Individual Plan</TableCell>
                  <TableCell>$200/month</TableCell>
                  <TableCell>Renewal Due</TableCell>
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
                  <p className="font-medium">New Claim Submission</p>
                  <p className="text-sm text-muted-foreground">Claim CLM-2024-003 requires immediate review</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                <Bell className="h-5 w-5 text-medical-blue mt-1" />
                <div>
                  <p className="font-medium">Policy Renewal Alert</p>
                  <p className="text-sm text-muted-foreground">5 policies due for renewal next week</p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

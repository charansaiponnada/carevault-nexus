
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, FileCheck, AlertTriangle } from "lucide-react";

export const InsuranceDashboard = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Insurance Dashboard</h1>
        <p className="text-muted-foreground">Monitor claims and policy status</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <h2 className="text-xl font-semibold">Total Processed</h2>
            <DollarSign className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-2xl font-bold text-medical-green">142</p>
          <p className="text-sm text-muted-foreground">Claims this month</p>
        </Card>
      </div>
    </div>
  );
};

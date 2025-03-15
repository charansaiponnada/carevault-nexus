import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, Activity, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Dashboard = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Welcome back, John</h1>
        <p className="text-muted-foreground">Monitor your health records and insurance status</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Insurance Score</h2>
            <Activity className="h-5 w-5 text-medical-green" />
          </div>
          <Progress value={75} className="mb-4 h-2 bg-gray-100" />
          <p className="text-sm text-medical-green font-medium">Your insurance score is good</p>
          <p className="text-xs text-muted-foreground mt-1">Last updated: Today</p>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Next Appointment</h2>
            <Clock className="h-5 w-5 text-medical-blue" />
          </div>
          <p className="text-medical-green font-medium">Dr. Sarah Wilson</p>
          <p className="text-sm text-muted-foreground">Tomorrow at 10:00 AM</p>
          <Button variant="outline" className="mt-4 w-full text-medical-blue hover:text-medical-green">
            View Details
          </Button>
        </Card>

        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Records</h2>
            <FileText className="h-5 w-5 text-medical-orange" />
          </div>
          <ul className="space-y-3">
            <li className="flex items-center justify-between text-sm">
              <span>Blood Test Results</span>
              <span className="text-muted-foreground">01/15/24</span>
            </li>
            <li className="flex items-center justify-between text-sm">
              <span>General Checkup</span>
              <span className="text-muted-foreground">12/28/23</span>
            </li>
          </ul>
          <Button variant="outline" className="mt-4 w-full text-medical-blue hover:text-medical-green">
            View All Records
          </Button>
        </Card>
      </div>
    </div>
  );
};


import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const Dashboard = () => {
  return (
    <div className="container py-8">
      <h1 className="text-4xl font-bold text-medical-blue mb-8">Welcome back, John</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Insurance Score</h2>
          <Progress value={75} className="mb-2" />
          <p className="text-sm text-gray-600">Your insurance score is good</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Next Appointment</h2>
          <p className="text-medical-green font-medium">Dr. Sarah Wilson</p>
          <p className="text-sm text-gray-600">Tomorrow at 10:00 AM</p>
        </Card>
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Records</h2>
          <ul className="space-y-2">
            <li className="text-sm">Blood Test Results - 01/15/24</li>
            <li className="text-sm">General Checkup - 12/28/23</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

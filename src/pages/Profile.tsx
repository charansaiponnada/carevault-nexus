
import { Card } from "@/components/ui/card";
import { UserCircle } from "lucide-react";

export const Profile = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information</p>
      </div>

      <Card className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <div className="h-20 w-20 rounded-full bg-medical-blue/10 flex items-center justify-center">
            <UserCircle className="h-12 w-12 text-medical-blue" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">John Doe</h2>
            <p className="text-muted-foreground">Patient ID: 123456</p>
          </div>
        </div>

        <div className="grid gap-4">
          <div>
            <label className="text-sm font-medium">Email</label>
            <p>john.doe@example.com</p>
          </div>
          <div>
            <label className="text-sm font-medium">Phone</label>
            <p>+1 (555) 123-4567</p>
          </div>
          <div>
            <label className="text-sm font-medium">Address</label>
            <p>123 Medical Street, Healthcare City, 12345</p>
          </div>
          <div>
            <label className="text-sm font-medium">Insurance Provider</label>
            <p>HealthCare Plus</p>
          </div>
        </div>
      </Card>
    </div>
  );
};



import { useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Clock, User } from "lucide-react";

export const RecordDetails = () => {
  const { id } = useParams();
  const record = {
    id: 1,
    name: "Annual Physical Report",
    date: "03/15/24",
    type: "Physical Exam",
    doctor: "Dr. Sarah Wilson",
    status: "available",
    details: "Complete annual physical examination including vital signs, BMI, and general health assessment.",
    department: "General Medicine",
    location: "Medical Center A",
  };

  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">{record.name}</h1>
        <p className="text-muted-foreground">Medical Record Details</p>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-medical-blue" />
              <div>
                <p className="font-medium">Date</p>
                <p className="text-sm text-muted-foreground">{record.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-medical-blue" />
              <div>
                <p className="font-medium">Doctor</p>
                <p className="text-sm text-muted-foreground">{record.doctor}</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <p className="font-medium">Details</p>
            <p className="text-sm text-muted-foreground">{record.details}</p>
            <Button className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download Record
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

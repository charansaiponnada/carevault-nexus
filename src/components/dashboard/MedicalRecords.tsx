
import { Card } from "@/components/ui/card";
import { FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const MedicalRecords = () => {
  const navigate = useNavigate();
  const records = [
    { id: 1, name: "Annual Physical Report", date: "03/15/24", type: "Physical Exam" },
    { id: 2, name: "Blood Test Results", date: "03/01/24", type: "Lab Results" },
    { id: 3, name: "X-Ray Report", date: "02/28/24", type: "Radiology" },
  ];

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h2 className="text-xl font-semibold">Medical Records</h2>
        <FileText className="h-5 w-5 text-medical-blue" />
      </div>
      <div className="space-y-4">
        {records.map((record) => (
          <div key={record.id} className="flex items-center justify-between border-b pb-2">
            <div>
              <p className="font-medium">{record.name}</p>
              <p className="text-sm text-muted-foreground">{record.date} - {record.type}</p>
            </div>
            <Button variant="ghost" size="icon">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <Button 
        variant="outline" 
        className="mt-4 w-full text-medical-blue hover:text-medical-green"
        onClick={() => navigate('/records')}
      >
        View All Records
      </Button>
    </Card>
  );
};

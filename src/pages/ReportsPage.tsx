
import { MedicalReports } from "@/components/dashboard/MedicalReports";

export const ReportsPage = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Medical Reports</h1>
        <p className="text-muted-foreground">View and manage your medical reports</p>
      </div>
      <MedicalReports fullView={true} />
    </div>
  );
};

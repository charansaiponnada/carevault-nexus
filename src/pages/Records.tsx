
import { RecordsTab } from "@/components/dashboard/RecordsTab";

export const Records = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Medical Records</h1>
        <p className="text-muted-foreground">View and manage your medical records</p>
      </div>
      <RecordsTab />
    </div>
  );
};

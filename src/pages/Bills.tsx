
import { MedicalBills } from "@/components/dashboard/MedicalBills";

export const Bills = () => {
  return (
    <div className="container py-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-4xl font-bold text-medical-blue">Medical Bills</h1>
        <p className="text-muted-foreground">View and manage your medical bills</p>
      </div>
      <MedicalBills fullView={true} />
    </div>
  );
};


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Plus, Download, Eye } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";

interface Bill {
  id: string;
  date: string;
  service: string;
  amount: number;
  status: "Paid" | "Unpaid" | "Processing" | "Overdue";
  provider: string;
}

export const MedicalBills = ({ fullView = false }: { fullView?: boolean }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [bills, setBills] = useState<Bill[]>([
    { 
      id: "B123456", 
      date: "2024-05-10", 
      service: "Primary Care Visit", 
      amount: 125.00, 
      status: "Paid", 
      provider: "City Medical Center" 
    },
    { 
      id: "B123457", 
      date: "2024-05-15", 
      service: "Lab Tests", 
      amount: 210.50, 
      status: "Unpaid", 
      provider: "Quest Diagnostics" 
    },
    { 
      id: "B123458", 
      date: "2024-05-20", 
      service: "Specialist Consultation", 
      amount: 275.00, 
      status: "Processing", 
      provider: "Cardiology Associates" 
    },
    { 
      id: "B123459", 
      date: "2024-04-28", 
      service: "Prescription Refill", 
      amount: 45.75, 
      status: "Overdue", 
      provider: "MedExpress Pharmacy" 
    },
  ]);

  const getBadgeStyle = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800";
      case "Unpaid":
        return "bg-amber-100 text-amber-800";
      case "Processing":
        return "bg-blue-100 text-blue-800";
      case "Overdue":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const displayedBills = fullView ? bills : bills.slice(0, 3);

  return (
    <Card className={`p-6 hover:shadow-lg transition-shadow ${!fullView ? 'h-full' : ''}`}>
      <CardHeader className="px-0 pt-0">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-medical-blue" />
            <CardTitle className="text-xl font-semibold">Medical Bills</CardTitle>
          </div>
          {!fullView && (
            <Button 
              variant="outline" 
              size="sm" 
              className="text-medical-blue"
              onClick={() => navigate("/bills")}
            >
              View All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-0 pt-0">
        <div className="space-y-4">
          {displayedBills.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayedBills.map((bill) => (
                  <div key={bill.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-sm">{bill.service}</span>
                      <Badge className={getBadgeStyle(bill.status)}>
                        {bill.status}
                      </Badge>
                    </div>
                    <p className="text-lg font-bold">${bill.amount.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{bill.provider}</p>
                    <p className="text-xs text-muted-foreground mb-3">Date: {bill.date}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="w-full">
                        <Eye className="mr-1 h-4 w-4" /> View
                      </Button>
                      {bill.status === "Unpaid" || bill.status === "Overdue" ? (
                        <Button size="sm" variant="default" className="w-full bg-medical-blue hover:bg-medical-green">
                          Pay Now
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" className="w-full">
                          <Download className="mr-1 h-4 w-4" /> Receipt
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {fullView && (
                <div className="flex justify-end mt-6">
                  <Button className="bg-medical-blue hover:bg-medical-green">
                    <Plus className="mr-2 h-4 w-4" /> Add New Bill
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8 border rounded-lg">
              <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
              <h3 className="text-lg font-medium">No Bills Yet</h3>
              <p className="text-sm text-muted-foreground mb-4">
                You don't have any medical bills yet
              </p>
              <Button className="bg-medical-blue hover:bg-medical-green">
                <Plus className="mr-2 h-4 w-4" /> Add Bill Manually
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
